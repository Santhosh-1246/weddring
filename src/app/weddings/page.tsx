import { Metadata } from "next";
import ClientCollectionGrid from "./ClientCollectionGrid";

export const metadata: Metadata = {
  title: "Weddings | WEDDRING PHOTOGRAPHY - Stories in Frames",
  description:
    "Explore our curated luxury client collections. Premium editorial wedding storytelling, candid portraits, and timeless celebrations.",
  openGraph: {
    title: "Weddings | WEDDRING PHOTOGRAPHY",
    description: "Curated wedding stories captured across India & international destinations.",
  },
};

export default function WeddingsPage() {
  return (
    <div className="min-h-screen bg-[#F7F4EE] text-[#222222] selection:bg-[#222222] selection:text-[#F7F4EE]">
      {/* Top Hero Heading */}
      <section className="pt-28 pb-12 md:pt-36 md:pb-16 px-6 md:px-12 max-w-7xl mx-auto text-center">
        <span className="text-xs uppercase tracking-[0.3em] font-sans text-[#777777] block mb-3 font-semibold">
          WEDDINGS
        </span>
        <h1 className="font-playfair text-4xl sm:text-5xl md:text-6xl font-normal tracking-tight text-[#111111] mb-5">
          Stories in Frames
        </h1>
        <p className="font-sans text-sm md:text-base text-[#666666] max-w-2xl mx-auto font-light leading-relaxed">
          A curated archive of intimate emotions, grandeur, and timeless wedding stories captured with an editorial lens.
        </p>
      </section>

      {/* Main Client Collection Grid */}
      <section className="pb-24 px-4 sm:px-6 md:px-12 max-w-7xl mx-auto">
        <ClientCollectionGrid />
      </section>
    </div>
  );
}
