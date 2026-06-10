import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Send, Check, Mail, Phone, MapPin, Database, Trash2, ShieldCheck, CreditCard } from "lucide-react";
import { CV_DATA } from "../data";
import { ContactMessage } from "../types";

export default function Contact() {
  const [form, setForm] = useState<ContactMessage>({
    name: "",
    email: "",
    subject: "",
    message: ""
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle");
  const [localMessages, setLocalMessages] = useState<ContactMessage[]>([]);

  // Load any submitted messages from localStorage to demonstrate real persistence
  useEffect(() => {
    try {
      const stored = localStorage.getItem("umar_cv_messages");
      if (stored) {
        setLocalMessages(JSON.parse(stored));
      }
    } catch (e) {
      console.error("Local storage lookup failed safely.", e);
    }
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      setSubmitStatus("error");
      return;
    }

    setIsSubmitting(true);

    // Simulate database injection latency
    setTimeout(() => {
      try {
        const updated = [...localMessages, { ...form }];
        localStorage.setItem("umar_cv_messages", JSON.stringify(updated));
        setLocalMessages(updated);
        
        setSubmitStatus("success");
        setForm({ name: "", email: "", subject: "", message: "" });
      } catch (err) {
        console.error("Storage error", err);
      } finally {
        setIsSubmitting(false);
      }
    }, 1200);
  };

  const clearMessages = () => {
    try {
      localStorage.removeItem("umar_cv_messages");
      setLocalMessages([]);
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <section id="subscribe" className="py-24 px-6 bg-[#141414] no-print border-t border-zinc-900">
      <div className="max-w-6xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <span className="text-[10px] font-mono uppercase tracking-[0.3em] font-semibold text-red-500 block">
            RENEW CONTRACT / MEMBERSHIP
          </span>
          <h2 className="text-3xl sm:text-4xl font-sans font-black tracking-tight text-white uppercase">
            Ready to subscribe to Umar's services?
          </h2>
          <p className="text-xs font-sans text-zinc-400 font-light">
            Enter your email and project parameters below to initiate a private consulting agreement stream. Channels are monitored hourly.
          </p>
          <div className="h-0.5 w-12 bg-red-650 mx-auto rounded-full" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Left Column: Direct channels */}
          <div className="lg:col-span-5 space-y-8 flex flex-col justify-between">
            <div className="space-y-6">
              <h3 className="text-sm font-semibold uppercase tracking-wider text-zinc-300 font-mono">
                Direct Streams & Gateways
              </h3>
              <p className="text-xs font-sans text-zinc-400 font-light leading-relaxed">
                Connect directly through primary channels or post a customized subscriber request on the right. Persisted securely in the console tray.
              </p>

              <div className="space-y-4 pt-2">
                <a
                  href={`mailto:${CV_DATA.contact.email}`}
                  className="flex items-center space-x-4 p-4 rounded-md border border-zinc-800 bg-[#181818] hover:border-red-650 transition-all duration-200 group cursor-pointer"
                >
                  <span className="p-3 bg-zinc-900 text-red-500 rounded group-hover:bg-[#E50914] group-hover:text-white transition-colors">
                    <Mail size={16} />
                  </span>
                  <div>
                    <span className="text-[8px] font-mono uppercase text-zinc-500 block font-bold">Email Stream</span>
                    <span className="text-xs font-semibold text-white block mt-0.5">{CV_DATA.contact.email}</span>
                  </div>
                </a>

                <a
                  href={`tel:${CV_DATA.contact.phone.replace(/ /g, "")}`}
                  className="flex items-center space-x-4 p-4 rounded-md border border-zinc-800 bg-[#181818] hover:border-red-650 transition-all duration-200 group cursor-pointer"
                >
                  <span className="p-3 bg-zinc-900 text-red-500 rounded group-hover:bg-[#E50914] group-hover:text-white transition-colors">
                    <Phone size={16} />
                  </span>
                  <div>
                    <span className="text-[8px] font-mono uppercase text-zinc-500 block font-bold">Mobile Gateway</span>
                    <span className="text-xs font-semibold text-white block mt-0.5">{CV_DATA.contact.phone}</span>
                  </div>
                </a>

                <div className="flex items-center space-x-4 p-4 rounded-md border border-zinc-800 bg-[#181818] cursor-default">
                  <span className="p-3 bg-zinc-900 text-zinc-500 rounded">
                    <MapPin size={16} />
                  </span>
                  <div>
                    <span className="text-[8px] font-mono uppercase text-zinc-500 block font-bold">Server Base</span>
                    <span className="text-xs font-semibold text-white block mt-0.5">{CV_DATA.contact.location}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Simulated Live DB Log Viewer */}
            <AnimatePresence>
              {localMessages.length > 0 && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="border border-zinc-800 bg-[#181818] p-4 rounded-md space-y-3 shadow-lg"
                >
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center space-x-1.5 text-[9px] uppercase font-mono tracking-wider font-bold text-zinc-400">
                      <Database size={11} className="text-red-500 animate-pulse" />
                      <span>Subscriber Sessions Queue ({localMessages.length})</span>
                    </span>
                    <button
                      onClick={clearMessages}
                      className="p-1 text-zinc-500 hover:text-red-500 transition-colors cursor-pointer"
                      title="Clear session history"
                    >
                      <Trash2 size={13} />
                    </button>
                  </div>
                  <div className="max-h-40 overflow-y-auto space-y-2 pr-1 custom-scrollbar">
                    {localMessages.map((msg, idx) => (
                      <div key={idx} className="bg-black border border-zinc-850 p-2.5 rounded-sm text-xs font-mono">
                        <div className="flex justify-between font-bold text-red-500">
                          <span>{msg.name}</span>
                          <span className="text-zinc-500">{msg.email}</span>
                        </div>
                        <div className="text-zinc-300 truncate mt-1">
                          Sub: {msg.subject || "Undefined"} — {msg.message}
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Right Column: Interaction form styled like Netflix membership sign-up */}
          <div className="lg:col-span-7 bg-[#181818] border border-zinc-800 p-8 rounded-md shadow-2xl">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="name" className="text-[10px] uppercase font-mono tracking-widest text-zinc-400 font-bold block">
                    Your Full Name *
                  </label>
                  <input
                    id="name"
                    type="text"
                    name="name"
                    required
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Jane Doe"
                    className="w-full bg-[#141414] border border-zinc-800 focus:border-red-650 rounded-sm px-4 py-3 text-sm text-white placeholder-zinc-600 focus:outline-hidden transition-all font-sans"
                  />
                </div>

                <div className="space-y-2">
                  <label htmlFor="email" className="text-[10px] uppercase font-mono tracking-widest text-zinc-400 font-bold block">
                    Your Email *
                  </label>
                  <input
                    id="email"
                    type="email"
                    name="email"
                    required
                    value={form.email}
                    onChange={handleChange}
                    placeholder="jane@company.com"
                    className="w-full bg-[#141414] border border-zinc-800 focus:border-red-650 rounded-sm px-4 py-3 text-sm text-white placeholder-zinc-600 focus:outline-hidden transition-all font-sans"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label htmlFor="subject" className="text-[10px] uppercase font-mono tracking-widest text-zinc-400 font-bold block">
                  Service Request Subject
                </label>
                <input
                  id="subject"
                  type="text"
                  name="subject"
                  value={form.subject}
                  onChange={handleChange}
                  placeholder="Custom MERN Integration / Shopify Customization"
                  className="w-full bg-[#141414] border border-zinc-800 focus:border-red-650 rounded-sm px-4 py-3 text-sm text-white placeholder-zinc-600 focus:outline-hidden transition-all font-sans"
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="message" className="text-[10px] uppercase font-mono tracking-widest text-zinc-400 font-bold block">
                  Detailed Service Brief *
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={4}
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Provide parameters, specific APIs, desired schedule..."
                  className="w-full bg-[#141414] border border-zinc-800 focus:border-red-650 rounded-sm px-4 py-3 text-sm text-white placeholder-zinc-600 focus:outline-hidden transition-all font-sans resize-none"
                />
              </div>

              {/* Status Display Messages */}
              <AnimatePresence>
                {submitStatus === "success" && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="bg-[#00E676]/10 border border-[#00E676]/30 text-[#00E676] text-xs px-4 py-3 rounded-sm flex items-center space-x-2"
                  >
                    <Check size={14} className="text-black rounded-full bg-[#00E676] p-0.5" />
                    <span>Stream Connection Active! Parameters transferred to local persistence storage successfully.</span>
                  </motion.div>
                )}
                {submitStatus === "error" && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="bg-red-950/40 border border-red-900/30 text-red-400 text-xs px-4 py-3 rounded-sm"
                  >
                    Required connection values missing (*). Fill inputs and retry stream transfer.
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Red Netflix Style Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full sm:w-auto flex items-center justify-center space-x-2 px-6 py-3.5 bg-[#E50914] hover:bg-[#ff1522] text-white font-bold text-xs uppercase tracking-wider font-sans rounded-sm cursor-pointer disabled:bg-zinc-800 transition-colors"
              >
                {isSubmitting ? (
                  <div className="h-4 w-4 border-2 border-white/60 border-t-white rounded-full animate-spin" />
                ) : (
                  <>
                    <CreditCard size={14} />
                    <span>Submit Free Subscription Brief</span>
                  </>
                )}
              </button>

              <div className="mt-4 flex items-center justify-center space-x-1 text-[10px] text-zinc-500 font-mono">
                <ShieldCheck size={12} className="text-zinc-500" />
                <span>SSL Connection Standard. Free cancellation of requests.</span>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
