import bcrypt from "bcryptjs";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  const adminEmail = process.env.ADMIN_EMAIL ?? "admin@example.com";
  const adminPassword = process.env.ADMIN_PASSWORD ?? "Admin123!";
  const adminPasswordHash = await bcrypt.hash(adminPassword, 10);

  await prisma.user.upsert({
    where: { email: adminEmail },
    update: {
      name: "Store Admin",
      passwordHash: adminPasswordHash,
      role: "ADMIN",
    },
    create: {
      email: adminEmail,
      name: "Store Admin",
      passwordHash: adminPasswordHash,
      role: "ADMIN",
    },
  });

  const categories = [
    {
      name: "Home & Living",
      slug: "home-living",
      description: "Curated home decor and living essentials",
      thumbnail: "https://images.unsplash.com/photo-1556228578-8c89e6adf883?auto=format&fit=crop&w=400&q=60",
    },
    {
      name: "Work & Focus",
      slug: "work-focus",
      description: "Tools for productivity and focus",
      thumbnail: "https://images.unsplash.com/photo-1552820728-6f350f08b248?auto=format&fit=crop&w=400&q=60",
    },
    {
      name: "Travel & Carry",
      slug: "travel-carry",
      description: "Bags and gear for adventurers",
      thumbnail: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=400&q=60",
    },
    {
      name: "Audio & Tech",
      slug: "audio-tech",
      description: "Premium audio and technology products",
      thumbnail: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=400&q=60",
    },
  ];

  for (const category of categories) {
    await prisma.category.upsert({
      where: { slug: category.slug },
      update: category,
      create: category,
    });
  }

  const sampleProducts = [
    {
      name: "Canvas Weekender Bag",
      slug: "canvas-weekender-bag",
      description: "Durable carry-all with leather accents for short trips.",
      imageUrl: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=1200&q=80",
      images: [
        "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=1200&q=80",
        "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=1200&q=80",
      ],
      price: 8900,
      stock: 40,
      categorySlug: "travel-carry",
    },
    {
      name: "Minimal Desk Lamp",
      slug: "minimal-desk-lamp",
      description: "Warm LED lighting and adjustable arm for focused work.",
      imageUrl: "https://images.unsplash.com/photo-1519710164239-da123dc03ef4?auto=format&fit=crop&w=1200&q=80",
      images: [
        "https://images.unsplash.com/photo-1519710164239-da123dc03ef4?auto=format&fit=crop&w=1200&q=80",
      ],
      price: 6400,
      stock: 25,
      categorySlug: "work-focus",
    },
    {
      name: "Stoneware Coffee Set",
      slug: "stoneware-coffee-set",
      description: "Hand-glazed set of 4 mugs with matching serving pot.",
      imageUrl: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=1200&q=80",
      images: [
        "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=1200&q=80",
      ],
      price: 7200,
      stock: 30,
      categorySlug: "home-living",
    },
    {
      name: "Wireless Headphones",
      slug: "wireless-headphones",
      description: "Noise isolation and 30-hour battery for daily listening.",
      imageUrl: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=1200&q=80",
      images: [
        "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=1200&q=80",
      ],
      price: 12900,
      stock: 20,
      categorySlug: "audio-tech",
    },
    {
      name: "Eucalyptus Plant Stand",
      slug: "eucalyptus-plant-stand",
      description: "Modern minimalist wooden plant stand for any room.",
      imageUrl: "https://images.unsplash.com/photo-1515182629504-727d7753751f?auto=format&fit=crop&w=1200&q=80",
      images: [
        "https://images.unsplash.com/photo-1515182629504-727d7753751f?auto=format&fit=crop&w=1200&q=80",
      ],
      price: 4500,
      stock: 50,
      categorySlug: "home-living",
    },
    {
      name: "Mechanical Keyboard",
      slug: "mechanical-keyboard",
      description: "Premium typing experience with custom switches and hot-swap.",
      imageUrl: "https://images.unsplash.com/photo-1587829191301-dc798b83add3?auto=format&fit=crop&w=1200&q=80",
      images: [
        "https://images.unsplash.com/photo-1587829191301-dc798b83add3?auto=format&fit=crop&w=1200&q=80",
      ],
      price: 15900,
      stock: 15,
      categorySlug: "work-focus",
    },
    {
      name: "Leather Desk Pad",
      slug: "leather-desk-pad",
      description: "Premium vegetable-tanned leather mouse pad and desk organizer.",
      imageUrl: "https://images.unsplash.com/photo-1535139262971-187fc190c42f?auto=format&fit=crop&w=1200&q=80",
      images: ["https://images.unsplash.com/photo-1535139262971-187fc190c42f?auto=format&fit=crop&w=1200&q=80"],
      price: 5900,
      stock: 35,
      categorySlug: "work-focus",
    },
    {
      name: "Ceramic Planter Set",
      slug: "ceramic-planter-set",
      description: "Handmade ceramic planters perfect for succulents and small plants.",
      imageUrl: "https://images.unsplash.com/photo-1578628394836-b7f4f1b0f5c0?auto=format&fit=crop&w=1200&q=80",
      images: ["https://images.unsplash.com/photo-1578628394836-b7f4f1b0f5c0?auto=format&fit=crop&w=1200&q=80"],
      price: 3200,
      stock: 60,
      categorySlug: "home-living",
    },
    {
      name: "Canvas Organizer Pouch",
      slug: "canvas-organizer-pouch",
      description: "Durable canvas pouch for cables, chargers, and daily carry items.",
      imageUrl: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=1200&q=80",
      images: ["https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=1200&q=80"],
      price: 2400,
      stock: 80,
      categorySlug: "travel-carry",
    },
    {
      name: "USB-C Hub Multi-Port",
      slug: "usb-c-hub-multi-port",
      description: "7-in-1 USB-C hub with HDMI, USB 3.0, card reader, and power delivery.",
      imageUrl: "https://images.unsplash.com/photo-1625948515291-69613efd103f?auto=format&fit=crop&w=1200&q=80",
      images: ["https://images.unsplash.com/photo-1625948515291-69613efd103f?auto=format&fit=crop&w=1200&q=80"],
      price: 4900,
      stock: 25,
      categorySlug: "audio-tech",
    },
    {
      name: "Minimalist Wall Clock",
      slug: "minimalist-wall-clock",
      description: "Silent quartz wall clock with clean lines and wooden frame.",
      imageUrl: "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?auto=format&fit=crop&w=1200&q=80",
      images: ["https://images.unsplash.com/photo-1593642632823-8f785ba67e45?auto=format&fit=crop&w=1200&q=80"],
      price: 3900,
      stock: 45,
      categorySlug: "home-living",
    },
    {
      name: "Bamboo Desk Organizer",
      slug: "bamboo-desk-organizer",
      description: "Eco-friendly bamboo desk organizer with multiple compartments.",
      imageUrl: "https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&w=1200&q=80",
      images: ["https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&w=1200&q=80"],
      price: 4100,
      stock: 55,
      categorySlug: "work-focus",
    },
    {
      name: "Wool Felted Laptop Sleeve",
      slug: "wool-felted-laptop-sleeve",
      description: "100% wool felt protective sleeve for 13-15 inch laptops.",
      imageUrl: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=1200&q=80",
      images: ["https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=1200&q=80"],
      price: 6200,
      stock: 32,
      categorySlug: "travel-carry",
    },
    {
      name: "Bluetooth Speaker Compact",
      slug: "bluetooth-speaker-compact",
      description: "Portable Bluetooth speaker with 360° sound and 12-hour battery.",
      imageUrl: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=1200&q=80",
      images: ["https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=1200&q=80"],
      price: 8900,
      stock: 18,
      categorySlug: "audio-tech",
    },
    {
      name: "Linen Throw Pillow",
      slug: "linen-throw-pillow",
      description: "Natural linen throw pillow in warm neutral tones.",
      imageUrl: "https://images.unsplash.com/photo-1578500494198-246f612d03b3?auto=format&fit=crop&w=1200&q=80",
      images: ["https://images.unsplash.com/photo-1578500494198-246f612d03b3?auto=format&fit=crop&w=1200&q=80"],
      price: 3400,
      stock: 70,
      categorySlug: "home-living",
    },
    {
      name: "Ergonomic Monitor Stand",
      slug: "ergonomic-monitor-stand",
      description: "Adjustable monitor stand made from sustainable bamboo.",
      imageUrl: "https://images.unsplash.com/photo-1593642532400-2682a8787205?auto=format&fit=crop&w=1200&q=80",
      images: ["https://images.unsplash.com/photo-1593642532400-2682a8787205?auto=format&fit=crop&w=1200&q=80"],
      price: 5400,
      stock: 28,
      categorySlug: "work-focus",
    },
    {
      name: "Travel Toiletry Bag",
      slug: "travel-toiletry-bag",
      description: "Waterproof travel toiletry bag with hanging hook.",
      imageUrl: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=1200&q=80",
      images: ["https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=1200&q=80"],
      price: 3600,
      stock: 50,
      categorySlug: "travel-carry",
    },
    {
      name: "Wireless Charging Pad",
      slug: "wireless-charging-pad",
      description: "Fast 15W wireless charging pad compatible with all QI devices.",
      imageUrl: "https://images.unsplash.com/photo-1625948515291-69613efd103f?auto=format&fit=crop&w=1200&q=80",
      images: ["https://images.unsplash.com/photo-1625948515291-69613efd103f?auto=format&fit=crop&w=1200&q=80"],
      price: 3800,
      stock: 42,
      categorySlug: "audio-tech",
    },
    {
      name: "Linen Bedding Set",
      slug: "linen-bedding-set",
      description: "Premium 100% linen queen-size bedding set with deep pockets.",
      imageUrl: "https://images.unsplash.com/photo-1578500494198-246f612d03b3?auto=format&fit=crop&w=1200&q=80",
      images: ["https://images.unsplash.com/photo-1578500494198-246f612d03b3?auto=format&fit=crop&w=1200&q=80"],
      price: 18900,
      stock: 20,
      categorySlug: "home-living",
    },
    {
      name: "Collaborative Whiteboard",
      slug: "collaborative-whiteboard",
      description: "Smart whiteboard for digital collaboration and ideation.",
      imageUrl: "https://images.unsplash.com/photo-1552820728-6f350f08b248?auto=format&fit=crop&w=1200&q=80",
      images: ["https://images.unsplash.com/photo-1552820728-6f350f08b248?auto=format&fit=crop&w=1200&q=80"],
      price: 9900,
      stock: 12,
      categorySlug: "work-focus",
    },
    {
      name: "Compact Camera Bag",
      slug: "compact-camera-bag",
      description: "Weather-resistant camera bag with customizable compartments.",
      imageUrl: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=1200&q=80",
      images: ["https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=1200&q=80"],
      price: 7400,
      stock: 22,
      categorySlug: "travel-carry",
    },
    {
      name: "Premium Earbuds",
      slug: "premium-earbuds",
      description: "True wireless earbuds with active noise cancellation and 8-hour battery.",
      imageUrl: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=1200&q=80",
      images: ["https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=1200&q=80"],
      price: 14900,
      stock: 16,
      categorySlug: "audio-tech",
    },
    {
      name: "Standing Desk Mat",
      slug: "standing-desk-mat",
      description: "Anti-fatigue mat with memory foam for standing work.",
      imageUrl: "https://images.unsplash.com/photo-1552820728-6f350f08b248?auto=format&fit=crop&w=1200&q=80",
      images: ["https://images.unsplash.com/photo-1552820728-6f350f08b248?auto=format&fit=crop&w=1200&q=80"],
      price: 4800,
      stock: 38,
      categorySlug: "work-focus",
    },
  ];

  for (const product of sampleProducts) {
    const { categorySlug, ...productData } = product;
    const category = await prisma.category.findUnique({
      where: { slug: categorySlug },
    });

    await prisma.product.upsert({
      where: { slug: product.slug },
      update: productData,
      create: {
        ...productData,
        categoryId: category?.id,
      },
    });
  }
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
