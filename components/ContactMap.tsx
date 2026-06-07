export default function ContactMap() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
      <div className="relative overflow-hidden rounded-[2rem] border border-[#c7ad8c] bg-[#d9c2a1] shadow-[0_32px_80px_rgba(0,0,0,0.08)]">
        <iframe
          title="Nestframe Studio location"
          src="https://www.google.com/maps?q=214+Waverly+Lane+New+York+NY&output=embed"
          className="h-[500px] w-full border-0 filter saturate-80 contrast-[1.08] brightness-[1.02] sepia-30 hue-rotate-8"
          loading="lazy"
        />
        <div className="pointer-events-none absolute inset-0 bg-[#bf9f75]/25" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#e6c8a8]/35 via-transparent to-transparent" />
      </div>
    </section>
  );
}
