import Header from '../components/Header';
import PageHero from '../components/PageHero';
import FadeInSection from '../components/FadeInSection';
import BackToTop from '../components/BackToTop';

export default function Home() {
  return (
    <main>
      <Header />
      
      <PageHero
        smallTitle="Sekilas Tentang Kami"
        bigTitle="Salah Satu Perusahaan Tambang Terkemuka"
        imageUrl="https://images.unsplash.com/photo-1578328819058-b69f3a3b0f6b?q=80&w=1974"
      />

      <FadeInSection>
        <section className="max-w-5xl mx-auto px-6 py-16">
          <div className="bg-gray-100 p-10 rounded space-y-6 text-gray-700 leading-relaxed shadow-sm hover:shadow-lg transition-shadow duration-500">
            <h2 className="font-bold text-slate-800">PT FREEPORT INDONESIA</h2>
            <p>
              Merupakan perusahaan tambang mineral afiliasi dari Freeport-McMoRan (FCX) dan
              Mining Industry Indonesia (MIND ID). PTFI menambang dan memproses bijih menghasilkan
              konsentrat yang mengandung tembaga, emas dan perak.
            </p>
            <p>
              Tambang di kawasan mineral Grasberg, Papua - Indonesia merupakan salah satu deposit
              tembaga dan emas terbesar di dunia.
            </p>
          </div>
        </section>
      </FadeInSection>

      <BackToTop />
    </main>
  );
}