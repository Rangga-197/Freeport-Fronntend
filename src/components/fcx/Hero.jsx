export default function FcxHero() {
  return (
    <section className="relative h-[380px] overflow-hidden">
      <video
        className="absolute inset-0 w-full h-full object-cover"
        src="/videos/hero-video.mp4"
        autoPlay
        loop
        muted
        playsInline
      />
    </section>
  );
}