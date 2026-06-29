import './Landing.css';
import HeroSection from './HeroSection';
import WhyChooseUs from './WhyChooseUs';
import AssessmentJourney from './AssessmentJourney';
import CareerTracks from './CareerTracks';
import CTASection from './CTASection';
import Navbar from '../../components/common/Navbar/Navbar';
import Footer from '../../components/common/Footer/Footer';

const Landing = () => {
  return (
    <div className="landing-page">
      <Navbar />
      <HeroSection />
      <WhyChooseUs />
      <AssessmentJourney />
      <CareerTracks />
      <CTASection />
      <Footer />
    </div>
  );
};

export default Landing;