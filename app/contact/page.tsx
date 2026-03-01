'use client';
import { useState } from 'react';

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="py-24 bg-background-light min-h-[70vh]">
      <div className="max-w-3xl mx-auto px-6 lg:px-12 text-center">
        <h1 className="text-5xl font-display italic mb-8">Contact Us</h1>
        <p className="text-stone-600 mb-12">
          Have a question about an order or our products? We&apos;re here to help.
        </p>
        
        {submitted ? (
          <div className="bg-soft-tan border border-primary/30 p-8 rounded text-left">
            <p className="text-stone-800 font-medium mb-2">Thank you for reaching out!</p>
            <p className="text-stone-600">We&apos;ve received your message and will get back to you soon. For urgent inquiries, you can also reach us on WhatsApp.</p>
            <button
              type="button"
              onClick={() => setSubmitted(false)}
              className="mt-6 text-primary font-medium uppercase tracking-widest text-sm hover:underline"
            >
              Send another message
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6 text-left">
            <div className="grid grid-cols-2 gap-6">
              <div>
                <label className="block text-sm uppercase tracking-widest text-stone-500 mb-2">First Name</label>
                <input type="text" required className="w-full border border-stone-300 p-3 outline-none focus:border-primary bg-white" />
              </div>
              <div>
                <label className="block text-sm uppercase tracking-widest text-stone-500 mb-2">Last Name</label>
                <input type="text" required className="w-full border border-stone-300 p-3 outline-none focus:border-primary bg-white" />
              </div>
            </div>
            <div>
              <label className="block text-sm uppercase tracking-widest text-stone-500 mb-2">Email</label>
              <input type="email" required className="w-full border border-stone-300 p-3 outline-none focus:border-primary bg-white" />
            </div>
            <div>
              <label className="block text-sm uppercase tracking-widest text-stone-500 mb-2">Message</label>
              <textarea rows={5} required className="w-full border border-stone-300 p-3 outline-none focus:border-primary bg-white"></textarea>
            </div>
            <button type="submit" className="w-full bg-stone-900 text-white py-4 font-medium tracking-widest uppercase text-sm hover:bg-primary transition-all">
              Send Message
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
