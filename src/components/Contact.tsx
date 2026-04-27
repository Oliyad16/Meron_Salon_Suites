import { motion } from "motion/react";
import { useState, FormEvent } from "react";
import Toast from "./ui/Toast";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [toast, setToast] = useState({ visible: false, message: "", type: "success" as "success" | "error" });

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // Build mailto link as a reliable no-backend solution
      const subject = encodeURIComponent(`New Inquiry from ${formData.name}`);
      const body = encodeURIComponent(
        `Name: ${formData.name}\nEmail: ${formData.email}\nPhone: ${formData.phone || "Not provided"}\n\nMessage:\n${formData.message}`
      );
      
      // Open mail client
      window.open(`mailto:hello@favoursuites.com?subject=${subject}&body=${body}`, "_self");

      // Simulate brief delay for UX
      await new Promise(resolve => setTimeout(resolve, 500));

      setToast({ visible: true, message: "Your email client has been opened. Send the message to complete your inquiry!", type: "success" });
      setFormData({ name: "", email: "", phone: "", message: "" });
    } catch {
      setToast({ visible: true, message: "Something went wrong. Please try again or email us directly.", type: "error" });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-24 bg-editorial-ink text-white">
      <div className="max-w-[1440px] mx-auto px-8 md:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <span className="text-[11px] font-bold uppercase tracking-[2px] text-editorial-accent mb-4 block">
              Contact Us
            </span>
            <h2 className="text-4xl md:text-6xl font-serif mb-8 leading-tight">
              Ready to take <br />
              <span className="italic text-editorial-accent">the leap?</span>
            </h2>
            <p className="text-lg text-white/60 mb-12 leading-relaxed max-w-md">
              Whether you're a professional looking for a suite or a client with a question, we're here to help.
            </p>
            
            <div className="space-y-6">
              <div>
                <h4 className="text-[10px] uppercase tracking-widest font-bold text-editorial-accent mb-2">Location</h4>
                <p className="text-sm text-white/80">123 Luxury Lane, Suite 500, Beverly Hills, CA 90210</p>
              </div>
              <div>
                <h4 className="text-[10px] uppercase tracking-widest font-bold text-editorial-accent mb-2">Email</h4>
                <a href="mailto:hello@favoursuites.com" className="text-sm text-white/80 hover:text-editorial-accent transition-colors">
                  hello@favoursuites.com
                </a>
              </div>
              <div>
                <h4 className="text-[10px] uppercase tracking-widest font-bold text-editorial-accent mb-2">Phone</h4>
                <a href="tel:+15551234567" className="text-sm text-white/80 hover:text-editorial-accent transition-colors">
                  (555) 123-4567
                </a>
              </div>
              <div>
                <h4 className="text-[10px] uppercase tracking-widest font-bold text-editorial-accent mb-2">Hours</h4>
                <p className="text-sm text-white/80">Mon — Sat: 8:00 AM — 9:00 PM</p>
                <p className="text-sm text-white/80">Sun: 10:00 AM — 6:00 PM</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            viewport={{ once: true }}
            className="bg-white/5 p-8 md:p-12 border border-white/10"
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-[10px] uppercase tracking-widest font-bold text-white/50 mb-2">
                  Full Name
                </label>
                <input
                  type="text"
                  id="name"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full bg-white/10 border border-white/20 px-4 py-3 text-sm focus:outline-none focus:border-editorial-accent transition-colors text-white placeholder-white/30"
                  placeholder="John Doe"
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="email" className="block text-[10px] uppercase tracking-widest font-bold text-white/50 mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full bg-white/10 border border-white/20 px-4 py-3 text-sm focus:outline-none focus:border-editorial-accent transition-colors text-white placeholder-white/30"
                    placeholder="john@example.com"
                  />
                </div>
                <div>
                  <label htmlFor="phone" className="block text-[10px] uppercase tracking-widest font-bold text-white/50 mb-2">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full bg-white/10 border border-white/20 px-4 py-3 text-sm focus:outline-none focus:border-editorial-accent transition-colors text-white placeholder-white/30"
                    placeholder="(555) 000-0000"
                  />
                </div>
              </div>
              <div>
                <label htmlFor="message" className="block text-[10px] uppercase tracking-widest font-bold text-white/50 mb-2">
                  Message
                </label>
                <textarea
                  id="message"
                  required
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full bg-white/10 border border-white/20 px-4 py-3 text-sm focus:outline-none focus:border-editorial-accent transition-colors resize-none text-white placeholder-white/30"
                  placeholder="How can we help you?"
                />
              </div>
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full btn-editorial bg-editorial-accent text-white hover:bg-editorial-accent/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? (
                  <span className="flex items-center justify-center gap-3">
                    <span className="spinner" />
                    Sending...
                  </span>
                ) : (
                  "Send Message"
                )}
              </button>
            </form>
          </motion.div>
        </div>
      </div>

      <Toast
        isVisible={toast.visible}
        message={toast.message}
        type={toast.type}
        onClose={() => setToast({ ...toast, visible: false })}
      />
    </section>
  );
}
