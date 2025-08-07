import { Inter } from "next/font/google";
import "./globals.css";
import { Header, Footer } from "@/components";
import { LanguageProvider } from "@/contexts/LanguageContext";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin", "latin-ext"],
});

export const metadata = {
  title: "Civic Rights FAQ Bot - SDG 16",
  description:
    "An AI-powered chatbot to help Indian citizens understand their civic and legal rights. Built for SDG 16 - Peace, Justice and Strong Institutions.",
  keywords:
    "civic rights, legal rights, India, RTI, FIR, arrest rights, consumer rights, voting rights",
  authors: [{ name: "Civic Rights Team" }],
  creator: "Civic Rights FAQ Bot",
  publisher: "SDG 16 Initiative",
  robots: "index, follow",
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#3b82f6" },
    { media: "(prefers-color-scheme: dark)", color: "#1e40af" },
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="icon" href="/favicon.ico" />
        <meta name="google" content="notranslate" />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                const savedTheme = localStorage.getItem('civicRightsTheme') || 'light';
                document.documentElement.classList.toggle('dark', savedTheme === 'dark');
              })();
            `,
          }}
        />
      </head>
      <body
        className={`${inter.variable} font-sans antialiased bg-white dark:bg-gray-900 text-gray-900 dark:text-white min-h-screen flex flex-col transition-colors duration-200`}
      >
        <LanguageProvider>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
        </LanguageProvider>
      </body>
    </html>
  );
}
