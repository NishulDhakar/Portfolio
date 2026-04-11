import Script from "next/script";
import { ViewTransitions } from "next-view-transitions";
import { ThemeProvider } from "@/components/common/ThemeProviders";
import ReactLenis from "lenis/react";
import ScrollToTop from "@/components/common/ScrollToTop";
import { generateMetadata as getMetadata } from "@/config/Meta";
import Footer from "@/components/landing/Footer";
import "./globals.css";
import Navbar from "@/components/landing/Navbar";

export const metadata = getMetadata("/");

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ViewTransitions>
      <html lang="en" suppressHydrationWarning>
        <body
          className="font-parkinsans antialiased min-h-screen"
          style={{
            backgroundImage: `radial-gradient(circle, rgba(0, 0, 0, 0.2) 1px, transparent 1px)`,
            backgroundSize: "20px 20px",
            backgroundPosition: "0 0",
          }}
        >
          {/* Umami Analytics */}
          <Script
            defer
            src="https://cloud.umami.is/script.js"
            data-website-id="8ac2cd61-52fb-4ab7-b3d4-c890367e1c0d"
            strategy="afterInteractive"
          />

          <ThemeProvider
            attribute="class"
            defaultTheme="system"
            enableSystem
            disableTransitionOnChange
          >
            <ReactLenis root>
              <div className="min-h-screen flex flex-col pb-12">
                <ScrollToTop />
                {/* <Navbar /> */}
                {children}

              </div>
            </ReactLenis>
          </ThemeProvider>
        </body>
      </html>
    </ViewTransitions>
  );
}
