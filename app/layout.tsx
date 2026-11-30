import type { Metadata, Viewport } from "next";
import "./globals.css";
import { CartProvider } from "@/components/cart/cart-context";
import { UserAuthProvider } from "@/components/auth/user-auth-context";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { CartDrawer } from "@/components/cart/cart-drawer";
import { AuthModal } from "@/components/auth/AuthModal";

import { ToastContainer } from "@/components/ui/toast";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#091D12",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://manbrofashion.in"),
  title: {
    default: "MANBRO Fashion | Luxury Menswear & Premium Apparel",
    template: "%s | MANBRO Fashion",
  },
  description:
    "MANBRO Fashion (manbrofashion.in) - Modern luxury menswear & apparel crafted with organic European flax, Italian wools, and tailored silhouettes. Direct WhatsApp ordering & India Post tracking.",
  keywords: [
    "MANBRO",
    "MANBRO Fashion",
    "manbrofashion",
    "manbrofashion.in",
    "luxury menswear",
    "premium apparel",
    "linen shirts",
    "tailored trousers",
    "India",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: "https://manbrofashion.in",
    siteName: "MANBRO Fashion",
    title: "MANBRO Fashion | Luxury Menswear & Premium Apparel",
    description:
      "Modern luxury menswear & apparel crafted with organic European flax, Italian wools, and tailored silhouettes.",
    images: [{ url: "/images/logo-mark.png", alt: "MANBRO Fashion" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "MANBRO Fashion | Luxury Menswear & Premium Apparel",
    description:
      "Modern luxury menswear & apparel crafted with organic European flax, Italian wools, and tailored silhouettes.",
    images: ["/images/logo-mark.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/images/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/images/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/images/logo-mark.png", type: "image/png" },
    ],
    apple: [
      { url: "/apple-icon.png", sizes: "180x180", type: "image/png" },
    ],
    shortcut: ["/favicon.ico"],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      name: "MANBRO Fashion",
      alternateName: ["MANBRO", "manbrofashion"],
      url: "https://manbrofashion.in",
      logo: "https://manbrofashion.in/images/logo-mark.png",
      email: "manbrostore@gmail.com",
      contactPoint: {
        "@type": "ContactPoint",
        telephone: "+91-9995974794",
        contactType: "customer service",
        areaServed: "IN",
      },
    },
    {
      "@type": "WebSite",
      name: "MANBRO Fashion",
      alternateName: ["MANBRO", "manbrofashion"],
      url: "https://manbrofashion.in",
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body suppressHydrationWarning className="bg-[#091D12] text-white min-h-screen flex flex-col font-sans antialiased selection:bg-[#d4af37] selection:text-black">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <UserAuthProvider>
          <CartProvider>
            <Header />
            <main className="flex-1">{children}</main>
            <CartDrawer />
            <AuthModal />
            <Footer />
            <ToastContainer />
          </CartProvider>
        </UserAuthProvider>
      </body>
    </html>
  );
}
