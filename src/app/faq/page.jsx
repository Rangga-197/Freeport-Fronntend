import Header from '../../components/Header';
import PageHero from '../../components/PageHero';
import Breadcrumb from '../../components/Breadcrumb';
import FaqAccordion from '../../components/FaqAccordion';
import Footer from '../../components/Footer';

export default function FaqPage() {
  return (
    <main>
      <Header />

      <PageHero
        smallTitle="FAQ"
        bigTitle=""
        imageUrl="https://images.unsplash.com/photo-1581093458791-9d09b4c2dbe4?q=80&w=2000"
      />

      <Breadcrumb
        items={[
          { label: 'Home', href: '/' },
          { label: 'FAQ' },
        ]}
      />

      <FaqAccordion />

      <Footer />
    </main>
  );
}