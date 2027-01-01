import type { Metadata } from "next";
import BookDetailContent from "@/components/books/BookDetailContent";
import BreadcrumbJsonLd from "@/components/shared/BreadcrumbJsonLd";
import { getBookById } from "@/data/books";
import { clinicInfo } from "@/data/clinic";

const book = getBookById("hijama");

export const metadata: Metadata = {
  title: book.seoTitle,
  description: book.seoDescription,
  alternates: {
    canonical: book.slug,
  },
  openGraph: {
    title: book.seoTitle,
    description: book.seoDescription,
    url: `${clinicInfo.domain}${book.slug}`,
    type: "book",
    images: [
      {
        url: `${clinicInfo.domain}${book.images[0].src}`,
        alt: book.images[0].alt.en,
      },
    ],
  },
};

export default function HijamaBookPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Books", path: "/#books" },
          { name: book.englishTitle, path: book.slug },
        ]}
      />
      <BookDetailContent book={book} />
    </>
  );
}
