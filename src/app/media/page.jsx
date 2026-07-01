import Header from '../../components/Header';
import MediaHero from '../../components/media/Hero';
import MediaLatestNews from '../../components/media/LatestNews';
import MediaPressRelease from '../../components/media/PressRelease';
import MediaFreeportFact from '../../components/media/FreeportFact';
import MediaPublication from '../../components/media/Publication';
import MediaGallery from '../../components/media/Gallery';
import MediaHighlightVideo from '../../components/media/HighlightVideo';
import Footer from '../../components/Footer';

export default function MediaPage() {
  return (
    <main>
      <Header />
      <MediaHero />
      <MediaLatestNews />
      <MediaPressRelease />
      <MediaFreeportFact />
      <MediaPublication />
      <MediaGallery />
      <MediaHighlightVideo />
      <Footer />
    </main>
  );
}