import Hero from '../components/Hero';
import Services from '../components/Services';
import Founder from '../components/Founder';
import Testimonials from '../components/Testimonials';
import FAQ from '../components/FAQ';
import Portfolio from './Portfolio';
import Contact from './Contact';

const Home = () => {
  return (
    <>
      <Hero />
      <Founder />
      <Services />
      {/* We can render the Portfolio page content here. It has its own padding, so we might need to adjust it later, but this works for now. */}
      <Portfolio />
      <Testimonials />
      <FAQ />
      <Contact />
    </>
  );
};

export default Home;
