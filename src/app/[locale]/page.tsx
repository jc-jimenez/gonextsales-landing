import Navbar   from "@/components/Navbar";
import Hero     from "@/components/Hero";
import Modules  from "@/components/Modules";
import Pricing  from "@/components/Pricing";
import Waitlist from "@/components/Waitlist";
import Footer   from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Modules />
        <Pricing />
        <Waitlist />
      </main>
      <Footer />
    </>
  );
}
