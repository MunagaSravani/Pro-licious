import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Navbar from "@/components/Navbar";
import Category from "@/components/Category";
import Featured from  "@/components/Featured";
import Vendors from "@/components/Vendors";

export default function Home() {
  return (
    <div>
        <Navbar />
        <Hero/>
        <Category />
        <Featured/>
        <Vendors/>
        <Footer />

    </div>
  );
}