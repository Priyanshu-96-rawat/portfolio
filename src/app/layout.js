import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import ScrollProgress from "@/components/scroll-progress";
import Preloader from "@/components/preloader";
import BackToTop from "@/components/back-to-top";
import "./globals.css";

export const metadata = {
  title: "Priyanshu | IoT Innovator & Embedded Systems Engineer",
  description: "Portfolio of Priyanshu — Electronics & Communication Engineering Student specializing in IoT, Embedded Systems, and Hardware Design.",
  keywords: ["IoT", "Embedded Systems", "Electronics", "Portfolio", "Engineer"],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <div className="bg-glow-container" aria-hidden="true">
          <div className="bg-glow-blob blob-cyan" />
          <div className="bg-glow-blob blob-purple" />
          <div className="bg-glow-blob blob-pink" />
        </div>
        <Preloader />
        <div className="noise-overlay" aria-hidden="true" />
        <ScrollProgress />
        <Navbar />
        <main>
          {children}
        </main>
        <Footer />
        <BackToTop />
      </body>
    </html>
  );
}
