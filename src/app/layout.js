import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeProvider } from "@/components/theme/ThemeProvider";
import { ThemeToaster } from "@/components/theme/ThemeToaster";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "IILMS — Delhi Police Special Cell",
  description:
    "Integrated Intelligence & Lead Management System (frontend prototype)",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col bg-theme text-theme text-base">
        <ThemeProvider>
          <TooltipProvider delayDuration={200}>
            {children}
            <ThemeToaster />
          </TooltipProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
