import { PrismaClient, CardNetworkType } from "@prisma/client";

const prisma = new PrismaClient();

const banks = [
  { name: "HDFC Bank", slug: "hdfc-bank" },
  { name: "ICICI Bank", slug: "icici-bank" },
  { name: "SBI Card", slug: "sbi-card" },
  { name: "State Bank of India", slug: "state-bank-of-india" },
  { name: "Axis Bank", slug: "axis-bank" },
  { name: "Federal Bank", slug: "federal-bank" },
  { name: "Kotak Mahindra Bank", slug: "kotak-mahindra-bank" },
  { name: "RBL Bank", slug: "rbl-bank" }
];

async function main() {
  for (const bank of banks) {
    await prisma.bank.upsert({
      where: { slug: bank.slug },
      update: { name: bank.name },
      create: bank
    });
  }

  for (const name of Object.values(CardNetworkType)) {
    await prisma.cardNetwork.upsert({
      where: { name },
      update: {},
      create: { name }
    });
  }

  const merchants = [
    ["Amazon", "amazon", "https://www.amazon.in"],
    ["Flipkart", "flipkart", "https://www.flipkart.com"],
    ["Myntra", "myntra", "https://www.myntra.com"],
    ["Croma", "croma", "https://www.croma.com"],
    ["Reliance Digital", "reliance-digital", "https://www.reliancedigital.in"],
    ["Swiggy", "swiggy", "https://www.swiggy.com"],
    ["Zomato", "zomato", "https://www.zomato.com"],
    ["MakeMyTrip", "makemytrip", "https://www.makemytrip.com"],
    ["Cleartrip", "cleartrip", "https://www.cleartrip.com"],
    ["AJIO", "ajio", "https://www.ajio.com"]
  ] as const;

  for (const [name, slug, websiteUrl] of merchants) {
    await prisma.merchant.upsert({
      where: { slug },
      update: { name, websiteUrl },
      create: { name, slug, websiteUrl }
    });
  }

  const categories = [
    ["Electronics", "electronics"],
    ["Fashion", "fashion"],
    ["Food Delivery", "food-delivery"],
    ["Travel", "travel"],
    ["Groceries", "groceries"]
  ] as const;

  for (const [name, slug] of categories) {
    await prisma.category.upsert({
      where: { slug },
      update: { name },
      create: { name, slug }
    });
  }

  console.log("CardWise seed completed.");
}

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(async () => prisma.$disconnect());
