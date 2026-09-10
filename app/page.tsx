import { Navbar } from "@/components/navigation/navbar";
import { Hero } from "@/components/sections/hero";
import ApiProfile from "@/components/sections/api-profile";
// import { Projects } from "@/components/sections/projects";
// import { Contact } from "@/components/sections/contact";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-background text-foreground">
        <Hero />
        <ApiProfile />
        {/* <Projects />
        <Contact /> */}
    </main>
    </>
  );
}