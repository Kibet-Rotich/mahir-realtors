import HeroSection from '@/components/home/HeroSection';
import FeaturedListings from '@/components/home/FeaturedListings';
import CategoryGrid from '@/components/home/CategoryGrid';
import WhyMahir from '@/components/home/WhyMahir';
import AreaHighlights from '@/components/home/AreaHighlights';
import Testimonials from '@/components/home/Testimonials';
import CtaSection from '@/components/home/CtaSection';
import LatestBlog from '@/components/home/LatestBlog';

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <FeaturedListings />
      <CategoryGrid />
      <WhyMahir />
      <AreaHighlights />
      <Testimonials />
      <CtaSection />
      <LatestBlog />
    </>
  );
}
