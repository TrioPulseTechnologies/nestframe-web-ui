import Link from "next/link";

export default function AboutCTA() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
      <div className="rounded-[2rem] border border-[#d6c6b6] bg-white p-12 shadow-[0_32px_80px_rgba(0,0,0,0.08)]">
        <div className="grid gap-12 lg:grid-cols-[1fr_0.8fr] lg:items-center">
          <div>
            <p className="text-sm uppercase tracking-[0.35em] text-[#8b7561]">
              Work with us
            </p>
            <h2 className="mt-6 text-4xl font-semibold tracking-tight sm:text-5xl">
              Every project begins with a conversation.
            </h2>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-[#5b4f44]">
              We partner with clients to create interiors that feel polished, personal, and
              welcoming. From concept to completion, our approach is calm, collaborative,
              and consistently detail-driven.
            </p>
          </div>
          <div className="flex flex-col gap-4">
            <p className="rounded-3xl bg-[#f7f2eb] p-6 text-sm leading-7 text-[#5b4f44]">
              Whether you are renovating a home, reshaping a hospitality space, or designing
              a new build, Nestframe brings a quiet sense of luxury and a clear eye for shaping
              meaningful rooms.
            </p>
            <Link
              href="/contact"
              className="inline-flex w-full items-center justify-center rounded-full bg-[#6b4f3a] px-8 py-4 text-sm font-medium text-white transition hover:bg-[#5a4130] sm:w-auto"
            >
              Start your project
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
