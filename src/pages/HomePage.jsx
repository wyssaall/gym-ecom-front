import Hero from '../components/Hero';
import NewArrivals from '../components/NewArrivals';
import WhyUs from '../components/WhyUs';
import CategoriesSection from '../components/CategoriesSection';

export default function HomePage() {
  return (
    <div>
      <Hero />
      <NewArrivals />
      <WhyUs />
      <CategoriesSection />
    </div>
  );
}
