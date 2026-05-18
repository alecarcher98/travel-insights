import { PrismaClient } from "@prisma/client";
import {
  SEED_COUNTRIES,
  SEED_DESTINATIONS,
  generateSeasonData,
} from "../lib/data/destinations";

const prisma = new PrismaClient();

const COUNTRY_IMAGES: Record<string, string> = {
  JP: "https://images.unsplash.com/photo-1493976040374-85c8e912f188?w=400",
  IT: "https://images.unsplash.com/photo-1523906834658-6e24ef2386f9?w=400",
  TH: "https://images.unsplash.com/photo-1528183429752-a97d0bf99b5a?w=400",
  PT: "https://images.unsplash.com/photo-1555881400-632adc1ae5d8?w=400",
  ES: "https://images.unsplash.com/photo-1539037116277-4db20889f2d4?w=400",
  GR: "https://images.unsplash.com/photo-1613395877344-13d4a8e0d49b?w=400",
  MX: "https://images.unsplash.com/photo-1518659526054-11bf4f4cefb9?w=400",
  CR: "https://images.unsplash.com/photo-1537953773345-d172ccf13cf1?w=400",
  IS: "https://images.unsplash.com/photo-1504829857797-ddff29c27927?w=400",
  MA: "https://images.unsplash.com/photo-1489749798305-4fea3ae63d66?w=400",
  AU: "https://images.unsplash.com/photo-1523482580670-f6a7c0f6a2c8?w=400",
  NZ: "https://images.unsplash.com/photo-1469521669195-4b9b0b0b0b0b?w=400",
  FR: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=400",
  HR: "https://images.unsplash.com/photo-1555990793-da95938b9522?w=400",
  ID: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=400",
  VN: "https://images.unsplash.com/photo-1528128188390-6fbad09f3a65?w=400",
  TR: "https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?w=400",
  ZA: "https://images.unsplash.com/photo-1580060839134-75a5edda2e99?w=400",
  US: "https://images.unsplash.com/photo-1496442226666-8d0d0e62e951?w=400",
  GB: "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=400",
};

async function main() {
  console.log("Seeding database...");

  const countryMap = new Map<string, string>();

  for (const country of SEED_COUNTRIES) {
    const created = await prisma.country.upsert({
      where: { iso2: country.iso2 },
      update: {
        name: country.name,
        region: country.region,
        lat: country.lat,
        lng: country.lng,
        travelStyles: [...country.travelStyles],
        imageUrl: COUNTRY_IMAGES[country.iso2],
      },
      create: {
        iso2: country.iso2,
        name: country.name,
        region: country.region,
        lat: country.lat,
        lng: country.lng,
        travelStyles: [...country.travelStyles],
        imageUrl: COUNTRY_IMAGES[country.iso2],
      },
    });
    countryMap.set(country.iso2, created.id);
  }

  for (const dest of SEED_DESTINATIONS) {
    const countryId = countryMap.get(dest.countryIso2);
    if (!countryId) continue;

    const destination = await prisma.destination.upsert({
      where: { slug: dest.slug },
      update: {
        city: dest.city,
        description: dest.description,
        iataCode: dest.iataCode,
        travelStyles: dest.travelStyles,
        lat: dest.lat,
        lng: dest.lng,
        imageUrl: `https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=400&q=80`,
      },
      create: {
        countryId,
        city: dest.city,
        slug: dest.slug,
        description: dest.description,
        iataCode: dest.iataCode,
        travelStyles: dest.travelStyles,
        lat: dest.lat,
        lng: dest.lng,
        imageUrl: `https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=400&q=80`,
      },
    });

    const seasons = generateSeasonData(destination.id, dest.lat);
    for (const season of seasons) {
      await prisma.seasonSnapshot.upsert({
        where: {
          destinationId_month: {
            destinationId: destination.id,
            month: season.month,
          },
        },
        update: season,
        create: season,
      });
    }
  }

  console.log("Seed complete.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
