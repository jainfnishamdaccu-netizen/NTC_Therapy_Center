"use client";

import Image from "next/image";
import Link from "next/link";
import { books, booksSectionCopy } from "@/data/books";
import { whatsappLinks } from "@/lib/whatsapp";
import { useLanguage } from "@/components/shared/LanguageProvider";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";

export default function BooksSection() {
  const { t } = useLanguage();

  return (
    <section
      id="books"
      className="section-padding scroll-mt-24 bg-[#faf8fc]"
      aria-labelledby="books-heading"
    >
      <div className="container">
        <Reveal>
          <SectionHeading
            eyebrow={t(booksSectionCopy.eyebrow)}
            title={t(booksSectionCopy.title)}
            description={t(booksSectionCopy.description)}
          />
        </Reveal>

        <div className="mt-12 grid items-stretch gap-8 lg:grid-cols-2">
          {books.map((book, index) => (
            <Reveal key={book.id} delay={index * 0.1} className="h-full">
              <article className="group flex h-full flex-col overflow-hidden rounded-[28px] border border-[#e7dced] bg-white shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-[#cdb7e5] hover:shadow-xl hover:shadow-purple-950/10">
                <Link
                  href={book.slug}
                  className="relative block h-72 w-full shrink-0 overflow-hidden bg-[#f5effa] p-4 sm:h-80 lg:h-[340px]"
                  aria-label={`${book.englishTitle} — ${book.tamilTitle}`}
                >
                  <Image
                    src={book.images[0].src}
                    alt={t(book.images[0].alt)}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-contain p-3 transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute left-4 top-4 rounded-full bg-[#35145e]/90 px-3.5 py-1 text-xs font-semibold text-white backdrop-blur-sm">
                    {t(book.badge)}
                  </span>
                </Link>

                <div className="flex flex-1 flex-col p-6 sm:p-8">
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#67389b]">
                    {t(book.author)}
                  </p>

                  <h3 className="mt-2.5 text-xl font-bold leading-snug text-[#35145e] sm:text-2xl">
                    <Link
                      href={book.slug}
                      className="transition-colors hover:text-[#542580]"
                    >
                      {book.tamilTitle}
                    </Link>
                  </h3>

                  <p className="mt-1 text-base font-semibold text-[#542580]">
                    {book.englishTitle}
                  </p>

                  {book.priceDisplay && (
                    <p className="mt-2 inline-flex w-fit items-center rounded-full bg-[#f5effa] px-3 py-1 text-sm font-bold text-[#35145e] ring-1 ring-[#cdb7e5]">
                      {t(book.priceDisplay)}
                    </p>
                  )}

                  {book.subtitle && (
                    <p className="mt-1 text-sm text-[#655870]">
                      {t(book.subtitle)}
                    </p>
                  )}

                  <p className="mt-4 text-sm leading-7 text-[#51445d]">
                    {t(book.shortDescription)}
                  </p>

                  <div className="mt-5">
                    <p className="text-xs font-bold uppercase tracking-wider text-[#67389b]">
                      {t(booksSectionCopy.highlightsLabel)}
                    </p>
                    <ul className="mt-2.5 space-y-2 text-sm text-[#51445d]">
                      {book.highlights.slice(0, 3).map((highlight, i) => (
                        <li key={i} className="flex items-start gap-2.5">
                          <span
                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#8055b5]"
                            aria-hidden="true"
                          />
                          <span>{t(highlight)}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-auto flex flex-wrap items-center gap-3 pt-7">
                    <Link
                      href={book.slug}
                      className="inline-flex items-center justify-center rounded-full bg-[#542580] px-5 py-2.5 text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#35145e] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8055b5]"
                    >
                      {t(booksSectionCopy.viewDetails)}
                    </Link>
                    <a
                      href={whatsappLinks.book(book.whatsappTitle)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center rounded-full border border-[#cdb7e5] bg-[#f5effa] px-5 py-2.5 text-sm font-semibold text-[#542580] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#8055b5] hover:bg-[#ede5f7] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8055b5]"
                    >
                      {t(booksSectionCopy.enquireWhatsApp)}
                    </a>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
