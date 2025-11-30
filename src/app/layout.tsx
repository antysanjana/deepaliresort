import type { Metadata } from 'next';
// import { Geist, Geist_Mono } from "next/font/google";
import '@/styles/globals.css';
import { ThemeProvider } from '@/components/theme-provider';

// const geistSans = Geist({
//   variable: "--font-geist-sans",
//   subsets: ["latin"],
// });

// const geistMono = Geist_Mono({
//   variable: "--font-geist-mono",
//   subsets: ["latin"],
// });

export const metadata: Metadata = {
  title: 'Deepali Downtown Resort - Luxury Accommodation in Gazipur, Bangladesh',
  description: 'Experience luxury and comfort at Deepali Downtown Resort in Gazipur, Dhaka, Bangladesh. World-class amenities, fine dining, and exceptional service for your perfect getaway.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`antialiased`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
