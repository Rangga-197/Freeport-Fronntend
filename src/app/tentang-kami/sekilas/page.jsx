import Header from '../../../components/Header';
import PageHero from '../../../components/PageHero';
import FadeInSection from '../../../components/FadeInSection';
import BackToTop from '../../../components/BackToTop';
import Footer from '../../../components/Footer';

export default function SekilasTentangKami() {
  return (
    <main>
      <Header />

      <PageHero
        smallTitle="Sekilas Tentang Kami"
        bigTitle="Salah Satu Perusahaan Tambang Terkemuka"
        imageUrl="/images/hero-sekilas.jpg"
      />

      <FadeInSection>
        <section className="max-w-5xl mx-auto px-6 py-16">
          <div className="bg-gray-100 p-10 rounded space-y-6 text-gray-700 leading-relaxed shadow-sm hover:shadow-lg transition-shadow duration-500">
            <h2 className="font-bold text-slate-800">PT FREEPORT INDONESIA</h2>
            <p>
              Merupakan perusahaan tambang mineral afiliasi dari Freeport-McMoRan (FCX) dan
              Mining Industry Indonesia (MIND ID). PTFI menambang dan memproses bijih menghasilkan
              konsentrat yang mengandung tembaga, emas dan perak. Kami memasarkan konsentrat ke
              seluruh penjuru dunia dan terutama ke smelter tembaga dalam negeri, PT Smelting.
              Kami beroperasi di dataran tinggi terpencil di Pegunungan Sudirman, Kabupaten
              Mimika, Provinsi Papua, Indonesia.
            </p>
            <p>
              Tambang di kawasan mineral Grasberg, Papua - Indonesia merupakan salah satu deposit
              tembaga dan emas terbesar di dunia. Kami saat ini menambang pada fase akhir tambang
              terbuka Grasberg. Kami tengah mengerjakan beberapa proyek pada kawasan mineral
              Grasberg sehubungan dengan pengembangan beberapa tambang bawah tanah berkadar
              tinggi yang berskala besar dan berumur panjang.
            </p>

            <h3 className="font-bold text-slate-800 pt-4">Tentang Freeport-McMoRan</h3>
            <p>
              Freeport-McMoRan (FCX) merupakan suatu perusahaan tambang internasional terkemuka
              dengan kantor pusat di Phoenix, Arizona, Amerika Serikat. Portofolio aset FCX
              meliputi kawasan mineral Grasberg di Papua, Indonesia, hingga operasi tambang yang
              signifikan di Amerika Utara dan Amerika Selatan.
            </p>

            <h3 className="font-bold text-slate-800 pt-4">Tentang MIND ID</h3>
            <p>
              Merupakan Holding Industri Pertambangan Indonesia, dengan PT Indonesia Asahan
              Aluminium (Persero) (Inalum), PT ANTAM Tbk, PT Bukit Asam Tbk, PT Timah Tbk, dan
              PT Freeport Indonesia sebagai anggota holding.
            </p>
          </div>
        </section>
      </FadeInSection>

      <Footer />
      <BackToTop />
    </main>
  );
}