const { PrismaClient } = require("@prisma/client");
const bcrypt = require("bcryptjs");

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Seeding database...");

  const adminEmail = process.env.ADMIN_EMAIL ?? "admin@example.com";
  const adminPassword = process.env.ADMIN_PASSWORD ?? "Admin123!";
  const adminPasswordHash = await bcrypt.hash(adminPassword, 10);

  // Create admin user
  const admin = await prisma.user.upsert({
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

  console.log(`✅ Admin user: ${admin.email}`);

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

  console.log(`✅ Created ${categories.length} categories`);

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
      images: ["https://images.unsplash.com/photo-1519710164239-da123dc03ef4?auto=format&fit=crop&w=1200&q=80"],
      price: 6400,
      stock: 25,
      categorySlug: "work-focus",
    },
    {
      name: "Stoneware Coffee Set",
      slug: "stoneware-coffee-set",
      description: "Hand-glazed set of 4 mugs with matching serving pot.",
      imageUrl: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=1200&q=80",
      images: ["https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=1200&q=80"],
      price: 7200,
      stock: 30,
      categorySlug: "home-living",
    },
    {
      name: "Wireless Headphones",
      slug: "wireless-headphones",
      description: "Active noise-cancelling with 40-hour battery life.",
      imageUrl: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=1200&q=80",
      images: ["https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=1200&q=80"],
      price: 25000,
      stock: 15,
      categorySlug: "audio-tech",
    },
    {
      name: "Oak Dinner Table",
      slug: "oak-dinner-table",
      description: "Solid oak dining table seats up to 8 guests.",
      imageUrl: "https://images.unsplash.com/photo-1565182999555-2174d3e50319?auto=format&fit=crop&w=1200&q=80",
      images: ["https://images.unsplash.com/photo-1565182999555-2174d3e50319?auto=format&fit=crop&w=1200&q=80"],
      price: 42000,
      stock: 10,
      categorySlug: "home-living",
    },
    {
      name: "Travel Neck Pillow",
      slug: "travel-neck-pillow",
      description: "Memory foam pillow with compression bag.",
      imageUrl: "https://images.unsplash.com/photo-1559056199-641a0ac8b3f7?auto=format&fit=crop&w=1200&q=80",
      images: ["https://images.unsplash.com/photo-1559056199-641a0ac8b3f7?auto=format&fit=crop&w=1200&q=80"],
      price: 3500,
      stock: 60,
      categorySlug: "travel-carry",
    },
    {
      name: "Mechanical Keyboard",
      slug: "mechanical-keyboard",
      description: "RGB backlit mechanical keyboard for typing and gaming.",
      imageUrl: "https://images.unsplash.com/photo-1587829191301-a4f0e6ecb3b7?auto=format&fit=crop&w=1200&q=80",
      images: ["https://images.unsplash.com/photo-1587829191301-a4f0e6ecb3b7?auto=format&fit=crop&w=1200&q=80"],
      price: 12500,
      stock: 20,
      categorySlug: "audio-tech",
    },
    {
      name: "Ergonomic Office Chair",
      slug: "ergonomic-office-chair",
      description: "Adjustable lumbar support and armrests for all-day comfort.",
      imageUrl: "https://images.unsplash.com/photo-1506898657090-b894dba74f4f?auto=format&fit=crop&w=1200&q=80",
      images: ["https://images.unsplash.com/photo-1506898657090-b894dba74f4f?auto=format&fit=crop&w=1200&q=80"],
      price: 23000,
      stock: 18,
      categorySlug: "work-focus",
    },
  ];

  for (const product of sampleProducts) {
    const category = await prisma.category.findUnique({
      where: { slug: product.categorySlug },
    });

    if (!category) {
      console.warn(`⚠️ Category not found: ${product.categorySlug}`);
      continue;
    }

    await prisma.product.upsert({
      where: { slug: product.slug },
      update: {
        name: product.name,
        description: product.description,
        imageUrl: product.imageUrl,
        images: product.images,
        price: product.price,
        stock: product.stock,
        categoryId: category.id,
      },
      create: {
        name: product.name,
        slug: product.slug,
        description: product.description,
        imageUrl: product.imageUrl,
        images: product.images,
        price: product.price,
        stock: product.stock,
        categoryId: category.id,
      },
    });
  }

  console.log(`✅ Created ${sampleProducts.length} products`);
  console.log("🌱 Seeding complete!");
}

main()
  .catch((e) => {
    console.error("❌ Seeding failed:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
