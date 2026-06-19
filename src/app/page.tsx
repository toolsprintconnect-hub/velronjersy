import { StoreLanding } from "@/components/sections/store-landing";
import { faqs, pricing, productImages, ratingValue } from "@/data/store";

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Product",
      name: "Argentina Home Jersey 2026",
      description:
        "Premium Argentina jersey with lightweight fabric, HD printing, COD, and all India delivery through WhatsApp ordering.",
      brand: {
        "@type": "Brand",
        name: "Velron Store"
      },
      image: productImages.map((image) => `https://argentinafanstore.vercel.app${image.src}`),
      offers: {
        "@type": "Offer",
        availability: "https://schema.org/InStock",
        price: "2499",
        priceCurrency: "INR",
        url: "https://argentinafanstore.vercel.app"
      },
      aggregateRating: {
        "@type": "AggregateRating",
        ratingValue,
        reviewCount: 128
      }
    },
    {
      "@type": "FAQPage",
      mainEntity: faqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.answer
        }
      }))
    }
  ]
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <StoreLanding />
      <div className="sr-only">
        Current Price: {pricing.newPrice}, Old Price: {pricing.oldPrice}
      </div>
    </>
  );
}
