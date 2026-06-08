"use client";

import { useState } from "react";

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    projectType: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    try {
      setLoading(true);

      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: formData.name,
          contact: formData.email,
          service: formData.projectType,
          message: formData.message,
          company: "Nestframe Website Contact Form",
        }),
      });

      const data = await response.json();

      if (data.success) {
        setSuccess(true);

        setFormData({
          name: "",
          email: "",
          projectType: "",
          message: "",
        });
      }
    } catch (error) {
      console.error(error);
      alert("Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
      <div className="grid gap-16 lg:grid-cols-[1.2fr_0.8fr] lg:items-stretch">

        {/* Left Content */}
        <div className="space-y-10 h-full">
          <div className="h-full rounded-[2rem] bg-white p-10 shadow-[0_32px_80px_rgba(0,0,0,0.08)]">
            <p className="text-sm uppercase tracking-[0.35em] text-[#8b7561]">
              Reach us
            </p>

            <h2 className="mt-6 text-4xl font-semibold tracking-tight sm:text-5xl">
              A thoughtful conversation begins with the right details.
            </h2>

            <p className="mt-6 max-w-2xl text-lg leading-8 text-[#5c4f44]">
              Share a few notes about your project and timeline.
              We will follow up with a clear next step,
              from an initial consultation to a refined
              design proposal.
            </p>

            <div className="mt-10 grid gap-6 sm:grid-cols-2">

              <div className="rounded-3xl bg-[#f7f2eb] p-6">
                <p className="text-sm uppercase tracking-[0.35em] text-[#8b7561]">
                  Email
                </p>

                <p className="mt-4 text-lg font-semibold text-[#231d18]">
                  hello@nestframe.studio
                </p>
              </div>

              <div className="rounded-3xl bg-[#f7f2eb] p-6">
                <p className="text-sm uppercase tracking-[0.35em] text-[#8b7561]">
                  Phone
                </p>

                <p className="mt-4 text-lg font-semibold text-[#231d18]">
                  +91 84698 76543
                </p>
              </div>

              <div className="rounded-3xl bg-[#f7f2eb] p-6">
                <p className="text-sm uppercase tracking-[0.35em] text-[#8b7561]">
                  Office
                </p>

                <p className="mt-4 text-lg font-semibold text-[#231d18]">
                  503 Elegance Avenue
                  <br />
                  Marine road,
                  <br />
                  Mumbai 400020
                </p>
              </div>

              <div className="rounded-3xl bg-[#f7f2eb] p-6">
                <p className="text-sm uppercase tracking-[0.35em] text-[#8b7561]">
                  Response Time
                </p>

                <p className="mt-4 text-lg font-semibold text-[#231d18]">
                  Typically within 24-48 hours.
                </p>
              </div>

            </div>
          </div>
        </div>

        {/* Right Form */}
        <div className="rounded-[2rem] bg-[#1b1713] p-10 text-white shadow-[0_32px_80px_rgba(0,0,0,0.18)]">

          <p className="text-sm uppercase tracking-[0.35em] text-white/70">
            Send a message
          </p>

          <h2 className="mt-6 text-4xl font-semibold tracking-tight sm:text-5xl">
            Tell us about your vision.
          </h2>

          {success && (
            <div className="mt-6 rounded-2xl border border-green-500/30 bg-green-500/10 p-4 text-green-300">
              Thank you. Your inquiry has been submitted successfully.
            </div>
          )}

          <form
            onSubmit={handleSubmit}
            className="mt-10 space-y-6"
          >

            <label className="block text-sm text-white/80">
              <span className="mb-3 block font-medium text-white">
                Name
              </span>

              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    name: e.target.value,
                  })
                }
                placeholder="Your name"
                className="w-full rounded-3xl border border-white/15 bg-[#2a2520] px-5 py-4 text-sm text-white outline-none transition focus:border-[#8b7561]"
              />
            </label>

            <label className="block text-sm text-white/80">
              <span className="mb-3 block font-medium text-white">
                Email
              </span>

              <input
                type="email"
                required
                value={formData.email}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    email: e.target.value,
                  })
                }
                placeholder="you@example.com"
                className="w-full rounded-3xl border border-white/15 bg-[#2a2520] px-5 py-4 text-sm text-white outline-none transition focus:border-[#8b7561]"
              />
            </label>

            <label className="block text-sm text-white/80">
              <span className="mb-3 block font-medium text-white">
                Project Type
              </span>

              <input
                type="text"
                required
                value={formData.projectType}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    projectType: e.target.value,
                  })
                }
                placeholder="Residential, Villa, Apartment..."
                className="w-full rounded-3xl border border-white/15 bg-[#2a2520] px-5 py-4 text-sm text-white outline-none transition focus:border-[#8b7561]"
              />
            </label>

            <label className="block text-sm text-white/80">
              <span className="mb-3 block font-medium text-white">
                Message
              </span>

              <textarea
                required
                rows={6}
                value={formData.message}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    message: e.target.value,
                  })
                }
                placeholder="Share the details, spaces, or mood you want to achieve."
                className="w-full rounded-3xl border border-white/15 bg-[#2a2520] px-5 py-4 text-sm text-white outline-none transition focus:border-[#8b7561]"
              />
            </label>

            <button
              type="submit"
              disabled={loading}
              className="inline-flex w-full items-center justify-center rounded-full bg-[#6b4f3a] px-8 py-4 text-sm font-medium text-white transition hover:bg-[#5a4130] disabled:opacity-60"
            >
              {loading ? "Sending..." : "Send Inquiry"}
            </button>

          </form>
        </div>

      </div>
    </section>
  );
}