import { Baloo_2, Caveat, Nunito } from "next/font/google";
import "./globals.css";
import Nav from "../components/Nav";
import Footer from "../components/Footer";

const baloo = Baloo_2({
  variable: "--font-baloo",
  subsets: ["latin", "latin-ext"],
  weight: ["600", "700", "800"],
});

const caveat = Caveat({
  variable: "--font-caveat",
  subsets: ["latin", "latin-ext"],
  weight: ["600", "700"],
});

const nunito = Nunito({
  variable: "--font-nunito",
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700", "800"],
});

const siteUrl = "https://www.vmesniprostor.com";
const siteTitle = "Vmesni prostor — psihološka podpora za starše najstnikov";
const siteDescription =
  "Prevajalnik vedenja otrok in najstnikov ter psihološka podpora staršem, razumite, kaj vaš najstnik resnično sporoča.";

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: siteTitle,
    template: "%s",
  },
  description: siteDescription,
  verification: {
    google: [
      "uKYjbgbwTG0F2jbpyhMhikon3BjWIqbxZgmT_406MDA",
      "Oy2Gy_mAv8LNDmx5w2e8KFQtQ2UefBfgD7W_IC_6UPo",
    ],
  },
  openGraph: {
    title: siteTitle,
    description: siteDescription,
    url: siteUrl,
    siteName: "Vmesni prostor",
    locale: "sl_SI",
    type: "website",
    images: [{ url: "/logo.png" }],
  },
  twitter: {
    card: "summary",
    title: siteTitle,
    description: siteDescription,
    images: ["/logo.png"],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "Vmesni prostor",
  description: siteDescription,
  url: siteUrl,
  image: `${siteUrl}/logo.png`,
  email: "vmesniprostor@gmail.com",
  areaServed: "Slovenija",
  inLanguage: "sl",
  founder: {
    "@type": "Person",
    name: "Kristina Cvetković",
    jobTitle: "Psihologinja (mag. psihologije)",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="sl" className={`${baloo.variable} ${caveat.variable} ${nunito.variable}`}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <Nav />
        {children}
        <Footer />
      </body>
    </html>
  );
}
