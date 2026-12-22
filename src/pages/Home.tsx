import ContactSection from "../components/ContactSection";
import FeaturedProjects from "../components/home/FeaturedProjects";
import Hero from "../components/home/Hero";
import PlaySection from "../components/home/PlaySection";
import StackSection from "../components/home/StackSection";

const Home = () => (
  <>
    <Hero />
    <FeaturedProjects />
    <StackSection />
    <PlaySection />
    <ContactSection />
  </>
);

export default Home;
