import Header from '../../components/Header';
import PageHero from '../../components/PageHero';
import Breadcrumb from '../../components/Breadcrumb';
import ContactInfo from '../../components/ContactInfo';
import Footer from '../../components/Footer';

export default function KontakPage() {
  return (
    <main>
      <Header />

      <PageHero
        smallTitle="Kontak"
        bigTitle="Jika Anda memiliki pertanyaan lebih lanjut, jangan ragu untuk menghubungi kami"
        imageUrl="https://images.unsplash.com/photo-1578328819058-b69f3a3b0f6b?q=80&w=2000"
      />

      <Breadcrumb
        items={[
          { label: 'Home', href: '/' },
          { label: 'Kontak' },
        ]}
      />

      <ContactInfo />

      <Footer />
    </main>
  );
}