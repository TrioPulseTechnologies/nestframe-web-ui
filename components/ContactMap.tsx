export default function ContactMap() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
      <div className="relative overflow-hidden rounded-[2rem] border border-[#c7ad8c] bg-[#d9c2a1] shadow-[0_32px_80px_rgba(0,0,0,0.08)]">
        <iframe
          title="Nestframe Studio location"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3773.7246883770117!2d72.8202021749739!3d18.94357648223393!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7d1e25ee8439d%3A0x5acd924f2726ad2b!2sMarine%20Dr!5e0!3m2!1sen!2sin!4v1780949869582!5m2!1sen!2sin"
          className="h-[500px] w-full border-0 filter saturate-80 contrast-[1.08] brightness-[1.02] sepia-30 hue-rotate-8"
          loading="lazy"
        />
        <div className="pointer-events-none absolute inset-0 bg-[#bf9f75]/25" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#e6c8a8]/35 via-transparent to-transparent" />
      </div>
    </section>
  );
}
