import { CollectionItem } from "@/types/collection";

/**
 * INITIAL_COLLECTIONS — The canonical, hardcoded dataset.
 *
 * This is the single source of truth when:
 *  - MongoDB Atlas is not configured, OR
 *  - The database is empty.
 *
 * Keep this in sync with the MongoDB "collections" database so Vercel
 * shows the same content as local development.
 *
 * To push updates to Vercel after editing here:
 *   1. Commit & push this file to GitHub.
 *   2. Visit https://<your-vercel-domain>/api/seed?secret=<SEED_SECRET>
 *      to re-seed MongoDB with these values.
 */
export const INITIAL_COLLECTIONS: CollectionItem[] = [
  {
    id: "saif-tanzila",
    slug: "saif-tanzila",
    coupleName: "POOVARASU & HARSHINI",
    year: "2026",
    category: "WEDDING",
    coverImage:
      "https://res.cloudinary.com/cieltdkh/image/upload/v1786374292/photography/saif-tanzila/cnku3tpmdnxvb3o9eqz2.jpg",
    description:
      "A regal Nikah ceremony with opulent decor, intricate bridal details, and poetic candid storytelling.",
    order: 1,
    featuredImages: [
      "https://res.cloudinary.com/cieltdkh/image/upload/v1786374309/photography/saif-tanzila/cf1ybefb1czmazviidod.jpg",
      "https://res.cloudinary.com/cieltdkh/image/upload/v1786374330/photography/saif-tanzila/icqffxlzxox3vkno3tcg.jpg",
      "https://res.cloudinary.com/cieltdkh/image/upload/v1786374344/photography/saif-tanzila/fmlaamtjdxsqjyh6pphh.jpg",
      "https://res.cloudinary.com/cieltdkh/image/upload/v1786374347/photography/saif-tanzila/kuzdikzztfryenadvvmq.jpg",
    ],
    galleryImages: [
      "https://res.cloudinary.com/cieltdkh/image/upload/v1786374309/photography/saif-tanzila/cf1ybefb1czmazviidod.jpg",
      "https://res.cloudinary.com/cieltdkh/image/upload/v1786374330/photography/saif-tanzila/icqffxlzxox3vkno3tcg.jpg",
      "https://res.cloudinary.com/cieltdkh/image/upload/v1786374344/photography/saif-tanzila/fmlaamtjdxsqjyh6pphh.jpg",
      "https://res.cloudinary.com/cieltdkh/image/upload/v1786374347/photography/saif-tanzila/kuzdikzztfryenadvvmq.jpg",
    ],
  },
  {
    id: "ramon-prema",
    slug: "ramon-prema",
    coupleName: "ENGAGEMENT",
    year: "2026",
    category: "ENGAGEMENT",
    coverImage:
      "https://res.cloudinary.com/cieltdkh/image/upload/v1786374625/photography/ramon-prema/ewlcwwwspaw94pxsfhsf.jpg",
    description:
      "A breathtaking fusion of cultures coming together in a romantic seaside destination celebration.",
    order: 2,
    featuredImages: [
      "https://res.cloudinary.com/cieltdkh/image/upload/v1786374709/photography/ramon-prema/raajizflvokoiww556ow.jpg",
      "https://res.cloudinary.com/cieltdkh/image/upload/v1786374724/photography/ramon-prema/zshm6dqhszpfotzx9snk.jpg",
      "https://res.cloudinary.com/cieltdkh/image/upload/v1786374735/photography/ramon-prema/fasoew2jbwumq26vim1u.jpg",
    ],
    galleryImages: [
      "https://res.cloudinary.com/cieltdkh/image/upload/v1786374709/photography/ramon-prema/raajizflvokoiww556ow.jpg",
      "https://res.cloudinary.com/cieltdkh/image/upload/v1786374724/photography/ramon-prema/zshm6dqhszpfotzx9snk.jpg",
      "https://res.cloudinary.com/cieltdkh/image/upload/v1786374735/photography/ramon-prema/fasoew2jbwumq26vim1u.jpg",
    ],
  },
  {
    id: "manigandan-lokeshwari",
    slug: "manigandan-lokeshwari",
    coupleName: "MANIGANDAN & LOKESHWARI",
    year: "2026",
    category: "OUT DOOR SHOOT",
    coverImage:
      "https://res.cloudinary.com/cieltdkh/image/upload/v1786373994/photography/manigandan-lokeshwari/kjoiwjfbdxaqnlhmjksz.jpg",
    description:
      "Pure bliss and auspicious moments captured during traditional rituals and emotional family embraces.",
    order: 3,
    featuredImages: [
      "https://res.cloudinary.com/cieltdkh/image/upload/v1786374009/photography/manigandan-lokeshwari/qu9adiegvcgwu0ld7wfb.jpg",
      "https://res.cloudinary.com/cieltdkh/image/upload/v1786374015/photography/manigandan-lokeshwari/uckhyhzqodrmm5shp7xl.jpg",
      "https://res.cloudinary.com/cieltdkh/image/upload/v1786374026/photography/manigandan-lokeshwari/pxdqdhqzwcbr2w4toito.jpg",
      "https://res.cloudinary.com/cieltdkh/image/upload/v1786374039/photography/manigandan-lokeshwari/eod7azyajregdz7yrtej.jpg",
    ],
    galleryImages: [
      "https://res.cloudinary.com/cieltdkh/image/upload/v1786374009/photography/manigandan-lokeshwari/qu9adiegvcgwu0ld7wfb.jpg",
      "https://res.cloudinary.com/cieltdkh/image/upload/v1786374015/photography/manigandan-lokeshwari/uckhyhzqodrmm5shp7xl.jpg",
      "https://res.cloudinary.com/cieltdkh/image/upload/v1786374026/photography/manigandan-lokeshwari/pxdqdhqzwcbr2w4toito.jpg",
      "https://res.cloudinary.com/cieltdkh/image/upload/v1786374039/photography/manigandan-lokeshwari/eod7azyajregdz7yrtej.jpg",
    ],
  },
  {
    id: "pravin-sneha",
    slug: "pravin-sneha",
    coupleName: "PRAVIN & SNEHA",
    year: "2024",
    category: "Traditional Ceremony",
    coverImage: "/images/PRAVIN & SNEHA/thumbnail3.jpg",
    description:
      "An intimate temple wedding framed against ancient architectural grandeur.",
    order: 4,
    featuredImages: [
      "/images/PRAVIN & SNEHA/thumbnail3.jpg",
      "/images/PRAVIN & SNEHA/ps1.jpg",
      "/images/PRAVIN & SNEHA/ps2.jpg",
      "/images/PRAVIN & SNEHA/ps3.jpg",
    ],
    galleryImages: [
      "/images/PRAVIN & SNEHA/thumbnail3.jpg",
      "/images/PRAVIN & SNEHA/ps1.jpg",
      "/images/PRAVIN & SNEHA/ps2.jpg",
      "/images/PRAVIN & SNEHA/ps3.jpg",
      "/images/PRAVIN & SNEHA/ps4.jpg",
      "/images/PRAVIN & SNEHA/ps5.jpg",
    ],
  },
  {
    id: "rajkumar-bargavi",
    slug: "rajkumar-bargavi",
    coupleName: "RAJKUMAR & BARGAVI",
    year: "2025",
    category: "RECEPTION",
    coverImage:
      "https://res.cloudinary.com/cieltdkh/image/upload/v1786374877/photography/rajkumar-bargavi/acyn0bes1qghh4lfgmtc.jpg",
    description:
      "Elegance in every glance. Beauty in every frame. A majestic celebration of togetherness.",
    order: 5,
    featuredImages: [
      "https://res.cloudinary.com/cieltdkh/image/upload/v1786374903/photography/rajkumar-bargavi/glpldugcwphpel1lx1bp.jpg",
      "https://res.cloudinary.com/cieltdkh/image/upload/v1786374909/photography/rajkumar-bargavi/gwyrqyu6xtuf8ruvq4on.jpg",
      "https://res.cloudinary.com/cieltdkh/image/upload/v1786374929/photography/rajkumar-bargavi/tutjqempxq1zmm1e7ytd.jpg",
      "https://res.cloudinary.com/cieltdkh/image/upload/v1786374946/photography/rajkumar-bargavi/vw5r1ci2zpao4skfse08.jpg",
      "https://res.cloudinary.com/cieltdkh/image/upload/v1786374949/photography/rajkumar-bargavi/mlhocdbfm75ymhkjbxse.jpg",
    ],
    galleryImages: [
      "https://res.cloudinary.com/cieltdkh/image/upload/v1786374903/photography/rajkumar-bargavi/glpldugcwphpel1lx1bp.jpg",
      "https://res.cloudinary.com/cieltdkh/image/upload/v1786374909/photography/rajkumar-bargavi/gwyrqyu6xtuf8ruvq4on.jpg",
      "https://res.cloudinary.com/cieltdkh/image/upload/v1786374929/photography/rajkumar-bargavi/tutjqempxq1zmm1e7ytd.jpg",
      "https://res.cloudinary.com/cieltdkh/image/upload/v1786374946/photography/rajkumar-bargavi/vw5r1ci2zpao4skfse08.jpg",
      "https://res.cloudinary.com/cieltdkh/image/upload/v1786374949/photography/rajkumar-bargavi/mlhocdbfm75ymhkjbxse.jpg",
    ],
  },
];
