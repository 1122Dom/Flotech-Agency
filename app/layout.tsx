import type { Metadata } from "next";
import { Fraunces, Geist } from "next/font/google";
import "./globals.css";
import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";
import { cn } from "@/lib/utils";

const geist = Geist({subsets:['latin'],variable:'--font-sans'});

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-display"
});

export const metadata: Metadata = {
  metadataBase: new URL("https://flotech-agency.example"),
  title: {
    default: "FloTech Agency | Websites, AI Chatbots, and Support Systems",
    template: "%s | FloTech Agency"
  },
  description:
    "FloTech Agency helps small businesses win more customers with premium websites, AI chatbot integration, support systems, and online call center solutions.",
  keywords: [
    "web development agency",
    "AI chatbot integration",
    "customer support systems",
    "online call center setup",
    "small business agency"
  ],
  openGraph: {
    title: "FloTech Agency",
    description:
      "High-converting websites, automation, and support infrastructure for modern service businesses.",
    type: "website"
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className={cn(fraunces.variable, "font-sans", geist.variable)}>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(() => {
              try {
                const storedTheme = localStorage.getItem("flotech-theme");
                const theme = storedTheme === "light" ? "light" : "dark";
                document.documentElement.classList.remove("light", "dark");
                document.documentElement.classList.add(theme);
                document.documentElement.style.colorScheme = theme;
              } catch {
                document.documentElement.classList.add("dark");
                document.documentElement.style.colorScheme = "dark";
              }
            })();`
          }}
        />
      </head>
      <body className="font-[var(--font-sans)] antialiased">
        <div className="page-shell">
          <Navbar />
          <main>{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
