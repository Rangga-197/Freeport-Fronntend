import Header from '../components/Header';
import MediaHero from '../components/media/Hero';
import MediaLatestNews from '../components/media/LatestNews';
import MediaPressRelease from '../components/media/PressRelease';
import MediaFreeportFact from '../components/media/FreeportFact';
import MediaPublication from '../components/media/Publication';
import MediaGallery from '../components/media/Gallery';
import MediaHighlightVideo from '../components/media/HighlightVideo';
import Footer from '../components/Footer';
import BackToTop from '../components/BackToTop';
import SlideInSection from '../components/SlideInSection';

export default function Home() {
  return (
    <main>
      <Header />
      <MediaHero />

      <SlideInSection direction="left">
        <MediaLatestNews />
      </SlideInSection>

      <SlideInSection direction="right">
        <MediaPressRelease />
      </SlideInSection>

      <SlideInSection direction="left">
        <MediaFreeportFact />
      </SlideInSection>

      <SlideInSection direction="right">
        <MediaPublication />
      </SlideInSection>

      <SlideInSection direction="left">
        <MediaGallery />
      </SlideInSection>

      <SlideInSection direction="right">
        <MediaHighlightVideo />
      </SlideInSection>

      <Footer />
      <BackToTop />
    </main>
  );
}