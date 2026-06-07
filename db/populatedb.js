#!/usr/bin/env node

require("dotenv").config();
const { Client } = require("pg");

const CREATE_TABLES_SQL = `
CREATE TABLE IF NOT EXISTS categories (
  id INTEGER PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
  name VARCHAR(100) NOT NULL UNIQUE,
  description TEXT
);

CREATE TABLE IF NOT EXISTS products (
  id INTEGER PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
  title VARCHAR(255) NOT NULL,
  description TEXT,
  price NUMERIC(10, 2) NOT NULL DEFAULT 0.00,
  image_url VARCHAR(500),
  category_id INTEGER REFERENCES categories(id) ON DELETE SET NULL
);
`;

const categories = [
  {
    name: "Teddy Bears",
    description: "Classic and fluffy soft bears of all sizes.",
  },
  {
    name: "Sea Life",
    description:
      "Cute plush sharks, whales, and octopuses from the deep ocean.",
  },
  {
    name: "Fantasy Creatures",
    description: "Magical plush dragons, unicorns, and monsters.",
  },
];

const products = [
  {
    title: "Giant Huggable Bear",
    description:
      "A massive 150cm teddy bear, perfect for warm hugs and cozy room decor.",
    price: 49.99,
    image_url:
      "https://res.cloudinary.com/dbbpyppam/image/upload/w_400,h_400,c_fill,g_auto/f_auto/q_auto/dpr_auto/91ib9c9lKRL._AC_UF894_1000_QL80__fhfgpn",
    category_id: 1,
  },
  {
    title: "Vintage Brown Teddy",
    description:
      "Classic retro-style brown bear made from premium ultra-soft plush fabric.",
    price: 19.99,
    image_url:
      "https://res.cloudinary.com/dbbpyppam/image/upload/w_400,h_400,c_fill,g_auto/f_auto/q_auto/dpr_auto/il_570xN.7137248634_aelp_azgyui",
    category_id: 1,
  },

  {
    title: "Chonky Blue Shark",
    description:
      "The legendary plush shark. Soft, friendly, and great for taking photos.",
    price: 24.99,
    image_url:
      "https://res.cloudinary.com/dbbpyppam/image/upload/w_400,h_400,c_fill,g_auto/f_auto/q_auto/dpr_auto/original_kgp6on",
    category_id: 2,
  },
  {
    title: "Cute Pink Octopus",
    description:
      "A small reversible octopus plushie to show your mood to your friends.",
    price: 9.99,
    image_url:
      "https://res.cloudinary.com/dbbpyppam/image/upload/w_400,h_400,c_fill,g_auto/f_auto/q_auto/dpr_auto/images_ez2xdf",
    category_id: 2,
  },

  {
    title: "Baby Green Dragon",
    description:
      "A cute little dragon with tiny soft wings. Totally harmless and very lovable.",
    price: 29.99,
    image_url:
      "https://res.cloudinary.com/dbbpyppam/image/upload/w_400,h_400,c_fill,g_auto/f_auto/q_auto/dpr_auto/images1_rnq5tu",
    category_id: 3,
  },
];

async function main() {
  if (!process.env.DATABASE_URL) {
    console.error("Error: DATABASE_URL is not defined in .env file!");
    process.exit(1);
  }

  console.log("Connecting to the database...");
  const client = new Client({
    connectionString: process.env.DATABASE_URL,
  });

  try {
    await client.connect();
    console.log("Successfully connected!");

    console.log("Creating tables if they do not exist...");
    await client.query(CREATE_TABLES_SQL);

    console.log("Cleaning existing data...");
    await client.query(
      "TRUNCATE TABLE products, categories RESTART IDENTITY CASCADE;",
    );

    console.log("Seeding categories...");
    for (const cat of categories) {
      await client.query(
        "INSERT INTO categories (name, description) VALUES ($1, $2);",
        [cat.name, cat.description],
      );
    }

    console.log("Seeding products...");
    for (const prod of products) {
      await client.query(
        "INSERT INTO products (title, description, price, image_url, category_id) VALUES ($1, $2, $3, $4, $5);",
        [
          prod.title,
          prod.description,
          prod.price,
          prod.image_url,
          prod.category_id,
        ],
      );
    }

    console.log("All data successfully seeded! Done.");
  } catch (err) {
    console.error("Error during seeding process:", err);
  } finally {
    await client.end();
  }
}

main();
