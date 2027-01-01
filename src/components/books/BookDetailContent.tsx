"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { books, booksSectionCopy, type BookItem } from "@/data/books";
import { whatsappLinks } from "@/lib/whatsapp";
import { useLanguage } from "@/components/shared/LanguageProvider";
import Reveal from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";

export default function BookDetailContent({ book }: { book: BookItem }) {
  const { t } = useLanguage();
  const [activeIndex, setActiveIndex] = useState(0);
  const activeImage = book.images[activeIndex] ?? book.images[0];
  const otherBook = books.find((item) => item.id !== book.id);

  return (
    <div className="overflow-hidden">
      {/* Hero */}
      <section className="relative bg-gradient-to-br from-[#35145e] via-[#542580] to-[#8055b5] py-14 sm:py-18 lg:py-22">
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute -right-24 -top-28 h-80 w-80 rounded-full bg-purple-300/10 blur-3xl" />
          <div className="absolute -bottom-32 left-1/4 h-80 w-80 rounded-full bg-white/10 blur-3xl" />
        </div>

        <div className="container relative">
          <nav
            aria-label="Breadcrumb"
            className="mb-6 flex flex-wrap items-center gap-2 text-xs text-purple-200/90"
          >
            <Link href="/" className="hover:text-white">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <Link href="/#books" className="hover:text-white">
              {t(booksSectionCopy.title)}
            </Link>
            <span aria-hidden="true">/</span>
            <span className="font-medium text-white">{book.englishTitle}</span>
          </nav>

          <div className="grid items-start gap-10 lg:grid-cols-2 lg:gap-14">
            {/* Gallery */}
            <Reveal direction="left">
              <div className="space-y-4">
                <div className="relative aspect-square overflow-hidden rounded-[28px] border border-white/20 bg-white/10 p-2.5 backdrop-blur-sm sm:aspect-[4/3] lg:aspect-square">
                  <div className="relative h-full w-full overflow-hidden rounded-[20px] bg-white">
                    <Image
                      src={activeImage.src}
                      alt={t(activeImage.alt)}
                      fill
                      priority
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-3">
                  {book.images.map((img, idx) => (
                    <button
                      key={img.src}
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      aria-label={t(img.alt)}
                      aria-pressed={idx === activeIndex}
                      className={cn(
                        "relative aspect-square overflow-hidden rounded-2xl border-2 bg-white transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white",
                        idx === activeIndex
                          ? "border-white shadow-lg"
                          : "border-white/25 opacity-75 hover:opacity-100"
                      )}
                    >
                      <Image
                        src={img.src}
                        alt={t(img.alt)}
                        fill
                        sizes="(max-width: 1024px) 30vw, 15vw"
                        className="object-cover"
                      />
                    </button>
                  ))}
                </div>
              </div>
            </Reveal>

            {/* Details */}
            <Reveal direction="right" delay={0.1}>
              <div className="text-white">
                <span className="inline-flex rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.18em] text-purple-100">
                  {t(book.badge)}
                </span>

                <h1 className="mt-5 text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
                  {book.tamilTitle}
                </h1>

                <p className="mt-3 text-xl font-semibold text-purple-100 sm:text-2xl">
                  {book.englishTitle}
                </p>

                {book.subtitle && (
                  <p className="mt-2 text-base text-purple-200/95">
                    {t(book.subtitle)}
                  </p>
                )}

                <div className="mt-5 flex flex-wrap items-center gap-3">
                  <div className="inline-flex flex-wrap items-center gap-2 rounded-2xl border border-white/20 bg-white/10 px-4 py-2.5 text-sm">
                    <span className="font-semibold text-purple-200">
                      {t(booksSectionCopy.authorLabel)}:
                    </span>
                    <span className="font-bold text-white">{t(book.author)}</span>
                  </div>
                  {book.priceDisplay && (
                    <div className="inline-flex items-center rounded-2xl border border-white/25 bg-white/15 px-4 py-2.5 text-base font-bold text-white">
                      {t(book.priceDisplay)}
                    </div>
                  )}
                </div>

                <div className="mt-6 space-y-4 text-base leading-8 text-purple-100/92">
                  {book.description.map((paragraph, i) => (
                    <p key={i}>{t(paragraph)}</p>
                  ))}
                </div>

                <div className="mt-8 flex flex-wrap gap-4">
                  <a
                    href={whatsappLinks.book(book.whatsappTitle)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center rounded-full bg-white px-6 py-3 text-sm font-bold text-[#35145e] shadow-lg transition-all duration-200 hover:-translate-y-0.5 hover:bg-purple-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    {t(booksSectionCopy.enquireWhatsApp)}
                  </a>
                  <Link
                    href="/#books"
                    className="inline-flex items-center justify-center rounded-full border border-white/35 bg-white/10 px-6 py-3 text-sm font-semibold text-white transition-all duration-200 hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    {t(booksSectionCopy.backToBooks)}
                  </Link>
                </div>

                <p className="mt-4 text-xs leading-6 text-purple-200/80">
                  {t(booksSectionCopy.ctaHelper)}
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Highlights & Educational Note */}
      <section className="section-padding bg-[#faf8fc]">
        <div className="container grid gap-8 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <Reveal>
              <div className="rounded-[28px] border border-[#e7dced] bg-white p-7 shadow-sm sm:p-10">
                <h2 className="text-2xl font-bold text-[#35145e]">
                  {t(booksSectionCopy.highlightsLabel)}
                </h2>
                <ul className="mt-6 space-y-4">
                  {book.highlights.map((item, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-3.5 text-base leading-7 text-[#51445d]"
                    >
                      <span
                        className="mt-1.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#ede5f7] text-xs font-bold text-[#542580]"
                        aria-hidden="true"
                      >
                        ✓
                      </span>
                      <span>{t(item)}</span>
                    </li>
                  ))}
                </ul>

                <p className="mt-8 rounded-2xl border border-[#e7dced] bg-[#f5effa] px-5 py-4 text-sm leading-7 text-[#51445d]">
                  {t(booksSectionCopy.educationalNote)}
                </p>
              </div>
            </Reveal>
          </div>

          {otherBook && (
            <Reveal delay={0.1}>
              <aside className="flex h-full flex-col overflow-hidden rounded-[28px] border border-[#e7dced] bg-white shadow-sm">
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#f5effa]">
                  <Image
                    src={otherBook.images[0].src}
                    alt={t(otherBook.images[0].alt)}
                    fill
                    sizes="(max-width: 1024px) 100vw, 33vw"
                    className="object-cover"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#8055b5]">
                    {t(booksSectionCopy.otherBookLabel)}
                  </p>
                  <h3 className="mt-2 text-lg font-bold leading-snug text-[#35145e]">
                    {otherBook.tamilTitle}
                  </h3>
                  <p className="mt-1 text-sm font-semibold text-[#542580]">
                    {otherBook.englishTitle}
                  </p>
                  <div className="mt-auto pt-5">
                    <Link
                      href={otherBook.slug}
                      className="inline-flex w-full items-center justify-center rounded-full border border-[#cdb7e5] bg-[#f5effa] px-4 py-2.5 text-sm font-semibold text-[#542580] transition-colors hover:bg-[#ede5f7]"
                    >
                      {t(booksSectionCopy.viewDetails)}
                    </Link>
                  </div>
                </div>
              </aside>
            </Reveal>
          )}
        </div>
      </section>
    </div>
  );
}
