
"use client";

import { useState } from "react";
import { Button } from "@heroui/react";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { db } from "@/app/lib/firebase";
import toast from "react-hot-toast";

export default function ContactPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);

  async function submit(event) {
    event.preventDefault();
    setLoading(true);

    try {
      await addDoc(collection(db, "contactMessages"), {
        ...form,
        createdAt: serverTimestamp(),
        status: "New",
      });

      toast.success("Your message has been received!");

      setForm({
        name: "",
        email: "",
        message: "",
      });
    } catch (error) {
      toast.error(error.message || "Unable to send message.");
    } finally {
      setLoading(false);
    }
  }

  const updateForm = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };



  
  return (
    <main className="bg-white text-gray-900">

      {/* HERO */}
      <section className="bg-[#f7f5f0]">
        <div className="max-w-7xl mx-auto px-5 py-16 md:py-24 text-center">

          <p className="text-sm uppercase tracking-[0.25em] font-semibold text-gray-500 mb-5">
            Get In Touch
          </p>

          <h1 className="text-4xl md:text-6xl font-bold tracking-tight">
            We'd love to hear
            <span className="block text-gray-400 font-light">
              from you.
            </span>
          </h1>

          <p className="text-gray-600 max-w-xl mx-auto mt-6 leading-8">
            Have a question about our products, an order or anything else?
            Our team is here to help make your shopping experience better.
          </p>

        </div>
      </section>

      {/* CONTACT SECTION */}
      <section className="max-w-7xl mx-auto px-5 py-16 md:py-24">

        <div className="grid lg:grid-cols-5 gap-12 lg:gap-16">

          {/* LEFT INFORMATION */}
          <div className="lg:col-span-2">

            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-gray-500 mb-4">
              Contact Information
            </p>

            <h2 className="text-3xl md:text-4xl font-bold leading-tight">
              Let's make something great together.
            </h2>

            <p className="text-gray-500 leading-8 mt-5">
              Whether you need assistance with an order or want to know
              more about our products, simply send us a message.
            </p>

            <div className="mt-10 space-y-7">

              <div className="flex gap-4 items-start">
                <div className="w-12 h-12 rounded-xl bg-gray-100 flex items-center justify-center text-xl">
                  ✉
                </div>
                <div>
                  <h3 className="font-semibold">Email Support</h3>
                  <p className="text-sm text-gray-500 mt-1">
                    Send us your questions anytime.
                  </p>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <div className="w-12 h-12 rounded-xl bg-gray-100 flex items-center justify-center text-xl">
                  ♡
                </div>
                <div>
                  <h3 className="font-semibold">Customer First</h3>
                  <p className="text-sm text-gray-500 mt-1">
                    Your satisfaction is important to us.
                  </p>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <div className="w-12 h-12 rounded-xl bg-gray-100 flex items-center justify-center text-xl">
                  ✓
                </div>
                <div>
                  <h3 className="font-semibold">We're Here to Help</h3>
                  <p className="text-sm text-gray-500 mt-1">
                    We will review your message and get back to you.
                  </p>
                </div>
              </div>

            </div>
          </div>

          {/* CONTACT FORM */}
          <div className="lg:col-span-3">

            <form
              onSubmit={submit}
              className="border border-gray-200 rounded-2xl p-6 md:p-10 shadow-sm flex flex-col gap-6"
            >

              <div>
                <h2 className="text-2xl font-bold">
                  Send us a message
                </h2>
                <p className="text-sm text-gray-500 mt-2">
                  Fill in the details below and we'll be in touch.
                </p>
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-sm font-semibold">
                  Full Name
                </label>

                <input
                  required
                  name="name"
                  type="text"
                  placeholder="Enter your full name"
                  value={form.name}
                  onChange={updateForm}
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-black transition"
                />
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-sm font-semibold">
                  Email Address
                </label>

                <input
                  required
                  name="email"
                  type="email"
                  placeholder="Enter your email address"
                  value={form.email}
                  onChange={updateForm}
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-black transition"
                />
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-sm font-semibold">
                  Your Message
                </label>

                <textarea
                  required
                  name="message"
                  rows={6}
                  placeholder="Tell us how we can help you..."
                  value={form.message}
                  onChange={updateForm}
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-black transition resize-none"
                />
              </div>

              <Button
                type="submit"
                isLoading={loading}
                isDisabled={loading}
                className="bg-black text-white w-full rounded-xl h-12 font-semibold"
              >
                {loading ? "Sending..." : "Send Message →"}
              </Button>

              <p className="text-xs text-gray-400 text-center">
                Your information will be used only to respond to your inquiry.
              </p>

            </form>

          </div>
        </div>
      </section>

      {/* BOTTOM CTA */}
      <section className="bg-[#f8f8f8] py-14">
        <div className="max-w-4xl mx-auto px-5 text-center">

          <h2 className="text-2xl md:text-3xl font-bold">
            Thank you for choosing us.
          </h2>

          <p className="text-gray-500 mt-3 leading-7">
            We're always happy to help you find what you're looking for.
          </p>

        </div>
      </section>

    </main>
  );
}
