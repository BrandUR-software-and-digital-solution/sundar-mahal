import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import GalleryGrid from "@/components/GalleryGrid";
import CtaBand from "@/components/CtaBand";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "Photographs of the five halls at Sri Sundar Mahal, Sathyamangalam — interiors, exteriors, wedding stages, reception decor, dining halls and celebrations.",
  alternates: { canonical: "/gallery" },
};

export default function GalleryPage() {
  return (
    <>
      <PageHero
        image="/images/gallery/sundar-18.webp"
        alt="A wedding stage decorated with orange and white flowers at Sri Sundar Mahal"
        eyebrow="The halls, unedited"
        title="Look properly before you visit"
        intro="No stock photography and no borrowed rooms. These are the halls as they are on a function day, filtered by what you actually want to see."
        breadcrumb={[{ href: "/gallery", label: "Gallery" }]}
      />

      <section className="band bg-ivory-50">
        <div className="shell">
          <GalleryGrid />
        </div>
      </section>

      <CtaBand
        title="The photographs are good. The halls are better."
        body="Come and stand in the room, look at the ceiling, walk the dining hall and see the stage at the height it actually is. We are on the main road and open every day."
      />
    </>
  );
}
