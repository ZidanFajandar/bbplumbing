import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Bath, ChevronLeft, Image as ImageIcon } from "lucide-react";

const galleryItems = [
  { imageSrc: "/images/g1.jpeg", imageAlt: "Gallery image 1" },
  { imageSrc: "/images/g2.jpeg", imageAlt: "Gallery image 2" },
  { imageSrc: "/images/g3.jpeg", imageAlt: "Gallery image 3" },
  { imageSrc: "/images/g4.jpeg", imageAlt: "Gallery image 4" },
  { imageSrc: "/images/g5.jpeg", imageAlt: "Gallery image 5" },
  { imageSrc: "/images/g6.jpeg", imageAlt: "Gallery image 6" },
  { imageSrc: "/images/g7.jpeg", imageAlt: "Gallery image 7" },
  { imageSrc: "/images/g8.jpeg", imageAlt: "Gallery image 8" },
];

export const metadata: Metadata = {
  title: "Gallery | BB Plumbing & Handy Man",
  description: "A gallery of BB Plumbing & Handy Man work samples and project images.",
};

function isPlaceholder(value: string) {
  return value.trim().length === 0 || value.trim().toLowerCase() === "replace this";
}

function GalleryCard({
  imageSrc,
  imageAlt,
}: {
  imageSrc: string;
  imageAlt: string;
}) {
  const hasImage = !isPlaceholder(imageSrc);

  return (
    <article className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-soft transition-transform duration-200 hover:-translate-y-1 hover:shadow-card">
      <div className="aspect-[4/3] bg-slate-50">
        {hasImage ? (
          <div className="relative h-full w-full bg-white p-4 sm:p-5">
            <Image
              src={imageSrc}
              alt={imageAlt}
              fill
              sizes="(min-width: 1024px) 25vw, 100vw"
              className="object-contain object-center p-2"
            />
          </div>
        ) : (
          <div
            className="flex h-full items-center justify-center bg-[radial-gradient(circle_at_top,rgba(30,136,229,0.16),transparent_45%),linear-gradient(135deg,#eaf4ff_0%,#ffffff_56%,#fdf6f6_100%)]"
            aria-label={imageAlt}
          >
            <div className="grid h-16 w-16 place-items-center rounded-[1.25rem] border border-white/70 bg-white/80 shadow-sm backdrop-blur">
              <ImageIcon className="h-7 w-7 text-bright" />
            </div>
          </div>
        )}
      </div>
    </article>
  );
}

export default function GalleryPage() {
  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top_left,rgba(30,136,229,0.07),transparent_28%),linear-gradient(180deg,#ffffff_0%,#f7fbff_100%)] text-slate-900">
      <header className="border-b border-slate-200/80 bg-white/90 backdrop-blur-xl">
        <div className="container-page">
          <div className="flex h-20 items-center justify-between gap-4">
            <Link href="/" className="flex items-center gap-3">
              <div className="grid h-11 w-11 place-items-center rounded-2xl bg-navy text-white shadow-sm">
                <Bath className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.18em] text-navy">BB Plumbing</p>
                <p className="text-sm text-slate-500">Handy Man Services</p>
              </div>
            </Link>

            <Link
              href="/"
              className="inline-flex items-center gap-2 rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-900 shadow-sm transition hover:border-bright/30 hover:shadow-card"
            >
              <ChevronLeft className="h-4 w-4 text-bright" />
              Back Home
            </Link>
          </div>
        </div>
      </header>

      <section className="container-page py-12 sm:py-16">
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {galleryItems.map((item) => (
            <GalleryCard key={item.imageAlt} imageSrc={item.imageSrc} imageAlt={item.imageAlt} />
          ))}
        </div>
      </section>
    </main>
  );
}
