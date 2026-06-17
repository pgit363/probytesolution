import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import AIDevelopment from "@/components/AIDevelopment";
import Product from "@/components/Product";
import Process from "@/components/Process";
import About from "@/components/About";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Services />
        <AIDevelopment />
        <Product />
        <Process />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
