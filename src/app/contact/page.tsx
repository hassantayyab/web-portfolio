import { Metadata } from "next";
import { siteConfig } from "@/lib/metadata";
import ContactPageClient from "./contact-client";

export const metadata: Metadata = {
  title: "Contact",
  description: `Get in touch with ${siteConfig.name}. Send a message or schedule a call.`,
  keywords: ["Hassan Tayyab", "Product Engineer", "Contact"],
  openGraph: {
    title: `Contact | ${siteConfig.name}`,
    description: `Get in touch with ${siteConfig.name}. Send a message or schedule a call.`,
    url: `${siteConfig.url}/contact`,
    type: "website",
    images: [siteConfig.ogImage],
  },
  twitter: {
    card: "summary_large_image",
    title: `Contact | ${siteConfig.name}`,
    description: `Get in touch with ${siteConfig.name}.`,
    images: [siteConfig.ogImage],
  },
  alternates: {
    canonical: `${siteConfig.url}/contact`,
  },
};

export default function ContactPage() {
  return (
    <ContactPageClient />
  );
}

