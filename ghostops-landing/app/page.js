import Nav from "./components/Nav";
import Hero from "./components/Hero";
import HowItWorks from "./components/HowItWorks";
import WhyOperator from "./components/WhyOperator";
import EarlyAccess from "./components/EarlyAccess";
import Footer from "./components/Footer";

export default function Page() {
  return (
    <main className="relative">
      <Nav />
      <Hero />
      <HowItWorks />
      <WhyOperator />
      <EarlyAccess />
      <Footer />
    </main>
  );
}
