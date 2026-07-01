import FcxNavbar from '../../components/fcx/Navbar';
import FcxHero from '../../components/fcx/Hero';
import FcxIntro from '../../components/fcx/Intro';
import FcxStrategy from '../../components/fcx/Strategy';
import FcxValueGrid from '../../components/fcx/ValueGrid';
import FcxNewsDocuments from '../../components/fcx/NewsDocuments';
import FcxFooter from '../../components/fcx/Footer';

export default function FcxGlobalPage() {
  return (
    <main>
      <FcxNavbar />
      <FcxHero />
      <FcxIntro />
      <FcxStrategy />
      <FcxValueGrid />
      <FcxNewsDocuments />
      <FcxFooter />
    </main>
  );
}