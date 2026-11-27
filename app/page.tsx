import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import AchievementMarquee from "@/components/AchievementMarquee";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import Experience from "@/components/Experience";
import About from "@/components/About";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
    return (
        <div className="bg-[#0a0a0a] text-[#f2f2ee]">
            <Navbar />
            <main>
                <Hero />
                <AchievementMarquee />
                <Projects />
                <Skills />
                <Experience />
                <About />
                <Contact />
            </main>
            <Footer />
        </div>
    );
}
