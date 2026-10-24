import { Navbar } from "@/components/navigation/navbar";
import { Hero } from "@/components/sections/hero";
import ApiProfile from "@/components/sections/api-profile";
import Stack from "@/components/sections/stack";
import About from "@/components/sections/about";
// import { Projects } from "@/components/sections/projects";
import Connect from "@/components/sections/connect";
import Footer from "@/components/sections/footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="top" className="min-h-screen bg-background text-foreground">
        <Hero />
        <ApiProfile />
        <Stack />
        <About />
        {/* <Projects /> */}
        <Connect />
        <Footer />
      </main>
    </>
  );
}