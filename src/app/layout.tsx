import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { ThemeProvider } from "@/components/theme-provider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Loyal School - Modern Learning Platform",
  description: "Unlock your potential with Loyal School's premium online courses. Learn from expert instructors and advance your career.",
  keywords: ["Loyal School", "Online Learning", "Courses", "Education", "E-Learning", "Skills", "Professional Development"],
  authors: [{ name: "Loyal School Team" }],
  icons: {
    icon: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>🎓</text></svg>",
  },
  openGraph: {
    title: "Loyal School - Modern Learning Platform",
    description: "Unlock your potential with premium online courses",
    siteName: "Loyal School",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Loyal School - Modern Learning Platform",
    description: "Unlock your potential with premium online courses",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${geistSans.variable} ${geistMono.variable}`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          {children}
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}
