import Link from "next/link";

export default function ContactCTA() {
  return (
    <section className="bg-[#f7f2eb] py-20">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="rounded-[2rem] border border-[#d6c6b6] bg-white p-12 shadow-[0_32px_80px_rgba(0,0,0,0.08)]">
          <div className="grid gap-10 lg:grid-cols-[1fr_0.8fr] lg:items-center">
            <div>
              <p className="text-sm uppercase tracking-[0.35em] text-[#8b7561]">Let's begin</p>
              <h2 className="mt-6 text-4xl font-semibold tracking-tight sm:text-5xl">
                Ready to bring your space to life?
              </h2>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-[#5c4f44]">
                Connect with Nestframe Studio and start a project that feels considered, curated, and fully designed for how you live.
              </p>
            </div>
            <div className="flex items-center justify-center">
              <Link
                href="/contact"
                className="inline-flex rounded-full bg-[#6b4f3a] px-8 py-4 text-sm font-medium text-white transition hover:bg-[#5a4130]"
              >
                Contact the studio
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
