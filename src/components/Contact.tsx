import { motion } from "motion/react";
import { useState, FormEvent } from "react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    // In a real app, you'd send this to a server
    console.log("Form submitted:", formData);
    alert("Thank you for your message! We will get back to you soon.");
    setFormData({ name: "", email: "", message: "" });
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
                <p className="text-sm text-white/80">hello@favoursuites.com</p>
              </div>
              <div>
                <h4 className="text-[10px] uppercase tracking-widest font-bold text-editorial-accent mb-2">Phone</h4>
                <p className="text-sm text-white/80">(555) 123-4567</p>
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
                  className="w-full bg-white/10 border border-white/20 px-4 py-3 text-sm focus:outline-none focus:border-editorial-accent transition-colors"
                  placeholder="John Doe"
                />
              </div>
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
                  className="w-full bg-white/10 border border-white/20 px-4 py-3 text-sm focus:outline-none focus:border-editorial-accent transition-colors"
                  placeholder="john@example.com"
                />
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
                  className="w-full bg-white/10 border border-white/20 px-4 py-3 text-sm focus:outline-none focus:border-editorial-accent transition-colors resize-none"
                  placeholder="How can we help you?"
                />
              </div>
              <button
                type="submit"
                className="w-full btn-editorial bg-editorial-accent text-white hover:bg-editorial-accent/90 transition-colors"
              >
                Send Message
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
