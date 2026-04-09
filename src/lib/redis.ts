import { createClient } from "redis";

export type CartLineItem = {
  productId: string;
  quantity: number;
};

// Create Redis client with connection pooling
let redis: ReturnType<typeof createClient> | null = null;
let isConnecting = false;
let connectAttempts = 0;
const MAX_CONNECT_ATTEMPTS = 1;

async function getRedisClient() {
  if (redis) {
    return redis;
  }

  if (isConnecting) {
    // Wait for connection to complete
    let attempts = 0;
    while (!redis && isConnecting && attempts < 10) {
      await new Promise((resolve) => setTimeout(resolve, 50));
      attempts++;
    }
    return redis;
  }

  if (connectAttempts >= MAX_CONNECT_ATTEMPTS) {
    return null; // Give up after max attempts
  }

  isConnecting = true;
  connectAttempts++;

  try {
    const url = process.env.REDIS_URL || "redis://:@redis:6379";
    const client = createClient({
      url,
      socket: {
        connectTimeout: 1000, // 1 second timeout
        reconnectStrategy: () => false, // Don't retry
      },
    });

    client.on("error", () => {
      if (connectAttempts >= MAX_CONNECT_ATTEMPTS) {
        console.warn("Redis unavailable, using cookies for cart");
      }
    });

    await client.connect();
    redis = client;
    console.log("✓ Connected to Redis");
  } catch {
    console.warn("Redis not available, using cookie-based cart fallback");
    redis = null;
  } finally {
    isConnecting = false;
  }

  return redis;
}

export async function getCartFromRedis(cartId: string): Promise<CartLineItem[] | null> {
  try {
    const client = await getRedisClient();
    if (!client) {
      return null;
    }

    const data = await client.get(`cart:${cartId}`);
    return data ? JSON.parse(data) : null;
  } catch {
    // Silently fail - cookie fallback will handle it
    return null;
  }
}

export async function saveCartToRedis(cartId: string, items: CartLineItem[]): Promise<void> {
  try {
    const client = await getRedisClient();
    if (!client) {
      return;
    }

    await client.setEx(`cart:${cartId}`, 60 * 60 * 24 * 7, JSON.stringify(items));
  } catch {
    // Silently fail - cookie fallback will handle it
  }
}
