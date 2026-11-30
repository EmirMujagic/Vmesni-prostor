import { Fraunces, Nunito, Space_Mono } from "next/font/google";
import "./globals.css";
import Nav from "../components/Nav";
import Footer from "../components/Footer";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  weight: "variable",
  style: ["normal", "italic"],
  axes: ["opsz", "SOFT", "WONK"],
});

const nunito = Nunito({
  variable: "--font-nunito",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const spaceMono = Space_Mono({
  variable: "--font-space-mono",
  subsets: ["latin"],
  weight: ["400", "700"],
});

export const metadata = {
  title: "Vmesni prostor — psihološka podpora za starše najstnikov",
  description:
    "Prevajalnik vedenja otrok in najstnikov ter psihološka podpora staršem, razumite, kaj vaš najstnik resnično sporoča.",
  verification: {
    google: "uKYjbgbwTG0F2jbpyhMhikon3BjWIqbxZgmT_406MDA",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="sl" className={`${fraunces.variable} ${nunito.variable} ${spaceMono.variable}`}>
      <body>
        <Nav />
        {children}
        <Footer />
      </body>
    </html>
  );
}
