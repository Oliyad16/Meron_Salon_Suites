import { motion, AnimatePresence } from "motion/react";
import { Suite } from "../types";
import { Check, ChevronLeft, ChevronRight } from "lucide-react";
import { useState, FormEvent, MouseEvent } from "react";
import ConfirmationDialog from "./ui/ConfirmationDialog";
import Modal from "./ui/Modal";
import Toast from "./ui/Toast";

const availableSuites: Suite[] = [
  {
    id: "suite-101",
    type: "Premium Window Suite",
    description: "A bright, airy space with large windows and natural light. Perfect for high-end colorists.",
    images: [
      "https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1527799822344-42ad8c03ef95?auto=format&fit=crop&q=80&w=800"
    ],
    amenities: ["Natural Light", "Hydraulic Chair", "Shampoo Station", "Storage Cabinets"]
  },
  {
    id: "suite-104",
    type: "Executive Double Suite",
    description: "Spacious enough for two professionals. Features premium finishes and extra storage.",
    images: [
      "https://images.unsplash.com/photo-1527799822344-42ad8c03ef95?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?auto=format&fit=crop&q=80&w=800"
    ],
    amenities: ["2 Styling Stations", "Shared Shampoo Area", "Extra Storage", "Waiting Area"]
  },
  {
    id: "suite-108",
    type: "Private Esthetics Suite",
    description: "A quiet, secluded space designed for skin care, massage, or holistic treatments.",
    images: [
      "https://images.unsplash.com/photo-1512690190424-990c0c9965a8?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?auto=format&fit=crop&q=80&w=800"
    ],
    amenities: ["Soundproofing", "Dimmable Lighting", "Sink & Countertop", "Privacy Blinds"]
  }
];

function SuiteCarousel({ images }: { images: string[] }) {
  const [currentIndex, setCurrentIndex] = useState(0);

  const next = (e: MouseEvent) => {
    e.stopPropagation();
    setCurrentIndex((prev) => (prev + 1) % images.length);
  };

  const prev = (e: MouseEvent) => {
    e.stopPropagation();
    setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  return (
    <div className="relative aspect-[4/3] overflow-hidden bg-editorial-border group">
      <AnimatePresence mode="wait">
        <motion.img
          key={currentIndex}
          src={images[currentIndex]}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
      </AnimatePresence>
      
      {images.length > 1 && (
        <>
          <button
            onClick={prev}
            className="absolute left-4 top-1/2 -translate-y-1/2 w-8 h-8 flex items-center justify-center bg-white/80 backdrop-blur-sm text-editorial-ink opacity-0 group-hover:opacity-100 transition-opacity duration-300 hover:bg-white"
          >
            <ChevronLeft size={16} />
          </button>
          <button
            onClick={next}
            className="absolute right-4 top-1/2 -translate-y-1/2 w-8 h-8 flex items-center justify-center bg-white/80 backdrop-blur-sm text-editorial-ink opacity-0 group-hover:opacity-100 transition-opacity duration-300 hover:bg-white"
          >
            <ChevronRight size={16} />
          </button>
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-1.5">
            {images.map((_, idx) => (
              <div
                key={idx}
                className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${
                  idx === currentIndex ? "bg-editorial-accent w-4" : "bg-white/50"
                }`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}

export default function Leasing() {
  const [showConfirm, setShowConfirm] = useState(false);
  const [selectedSuite, setSelectedSuite] = useState<Suite | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [toast, setToast] = useState({ visible: false, message: "", type: "success" as "success" | "error" });
  const [inquiryData, setInquiryData] = useState({
    name: "",
    email: "",
    message: ""
  });

  const handleConfirmTour = () => {
    window.location.hash = "contact";
  };

  const handleInquirySubmit = async (e: FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // Build mailto link
      const subject = encodeURIComponent(`Suite Inquiry: ${selectedSuite?.type} (${selectedSuite?.id})`);
      const body = encodeURIComponent(
        `Name: ${inquiryData.name}\nEmail: ${inquiryData.email}\n\nSuite: ${selectedSuite?.type} (${selectedSuite?.id})\n\nMessage:\n${inquiryData.message}`
      );
      
      window.open(`mailto:hello@favoursuites.com?subject=${subject}&body=${body}`, "_self");

      await new Promise(resolve => setTimeout(resolve, 500));

      setToast({ visible: true, message: `Your inquiry for ${selectedSuite?.type} has been prepared. Send the email to complete!`, type: "success" });
      setSelectedSuite(null);
      setInquiryData({ name: "", email: "", message: "" });
    } catch {
      setToast({ visible: true, message: "Something went wrong. Please try again.", type: "error" });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="leasing" className="py-24 bg-white border-t border-editorial-border">
      <div className="max-w-[1440px] mx-auto px-8 md:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center mb-24">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <span className="text-[11px] font-bold uppercase tracking-[2px] text-editorial-accent mb-4 block">
              Leasing
            </span>
            <h2 className="text-4xl md:text-6xl font-serif text-editorial-ink mb-8 leading-tight">
              Start your salon <br />
              <span className="italic text-editorial-accent">today.</span>
            </h2>
            <p className="text-lg text-editorial-ink-light mb-10 leading-relaxed">
              Our suites are more than just a space—they are a launchpad for your personal brand. 
              Fully equipped, secure, and designed to impress.
            </p>
            <button 
              onClick={() => setShowConfirm(true)}
              className="btn-editorial btn-editorial-primary"
            >
              Schedule a Private Tour
            </button>
          </motion.div>
          
          <div className="relative">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="aspect-square bg-editorial-border overflow-hidden"
            >
              <img
                src="https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&q=80&w=1000"
                alt="Salon Suite"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              viewport={{ once: true }}
              className="absolute -bottom-10 -left-10 bg-editorial-accent p-10 hidden md:block"
            >
              <span className="text-white font-serif text-5xl block mb-2">0%</span>
              <span className="text-white/80 text-[10px] uppercase font-bold tracking-widest">
                Commission Splits
              </span>
            </motion.div>
          </div>
        </div>

        <div className="mb-16">
          <span className="text-[11px] font-bold uppercase tracking-[2px] text-editorial-accent mb-4 block">
            Available Suites
          </span>
          <h2 className="text-3xl md:text-4xl font-serif text-editorial-ink">
            Find Your Perfect <span className="italic">Space</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {availableSuites.map((suite, index) => (
            <motion.div
              key={suite.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group"
            >
              <SuiteCarousel images={suite.images} />
              <div className="mt-6">
                <h3 className="text-2xl font-serif text-editorial-ink mb-3">{suite.type}</h3>
                <p className="text-sm text-editorial-ink-light mb-6 leading-relaxed">
                  {suite.description}
                </p>
                <ul className="space-y-2 mb-8">
                  {suite.amenities.map((amenity) => (
                    <li key={amenity} className="flex items-center gap-2 text-xs text-editorial-ink-light">
                      <Check size={14} className="text-editorial-accent" />
                      {amenity}
                    </li>
                  ))}
                </ul>
                <button 
                  onClick={() => setSelectedSuite(suite)}
                  className="w-full btn-editorial btn-editorial-secondary"
                >
                  Inquire About This Suite
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <Modal
        isOpen={!!selectedSuite}
        onClose={() => setSelectedSuite(null)}
        title={`Inquiry: ${selectedSuite?.type}`}
      >
        {selectedSuite && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            <div>
              <div className="aspect-video overflow-hidden bg-editorial-border mb-6">
                <img
                  src={selectedSuite.images[0]}
                  alt={selectedSuite.type}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <h4 className="text-[10px] uppercase tracking-widest font-bold text-editorial-accent mb-2">Suite ID: {selectedSuite.id}</h4>
              <p className="text-sm text-editorial-ink-light leading-relaxed mb-6">
                {selectedSuite.description}
              </p>
              <div className="space-y-2">
                {selectedSuite.amenities.map(a => (
                  <div key={a} className="flex items-center gap-2 text-xs text-editorial-ink">
                    <Check size={14} className="text-editorial-accent" />
                    {a}
                  </div>
                ))}
              </div>
            </div>
            
            <form onSubmit={handleInquirySubmit} className="space-y-6">
              <div>
                <label className="block text-[10px] uppercase tracking-widest font-bold text-editorial-ink/50 mb-2">
                  Your Name
                </label>
                <input
                  required
                  type="text"
                  value={inquiryData.name}
                  onChange={e => setInquiryData({...inquiryData, name: e.target.value})}
                  className="w-full border border-editorial-border px-4 py-3 text-sm focus:outline-none focus:border-editorial-accent"
                  placeholder="Jane Smith"
                />
              </div>
              <div>
                <label className="block text-[10px] uppercase tracking-widest font-bold text-editorial-ink/50 mb-2">
                  Email Address
                </label>
                <input
                  required
                  type="email"
                  value={inquiryData.email}
                  onChange={e => setInquiryData({...inquiryData, email: e.target.value})}
                  className="w-full border border-editorial-border px-4 py-3 text-sm focus:outline-none focus:border-editorial-accent"
                  placeholder="jane@example.com"
                />
              </div>
              <div>
                <label className="block text-[10px] uppercase tracking-widest font-bold text-editorial-ink/50 mb-2">
                  Questions about {selectedSuite.id}
                </label>
                <textarea
                  required
                  rows={4}
                  value={inquiryData.message}
                  onChange={e => setInquiryData({...inquiryData, message: e.target.value})}
                  className="w-full border border-editorial-border px-4 py-3 text-sm focus:outline-none focus:border-editorial-accent resize-none"
                  placeholder="I'd like to know more about..."
                />
              </div>
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full btn-editorial bg-editorial-ink text-white py-4 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? (
                  <span className="flex items-center justify-center gap-3">
                    <span className="spinner" />
                    Sending...
                  </span>
                ) : (
                  "Send Inquiry"
                )}
              </button>
            </form>
          </div>
        )}
      </Modal>

      <ConfirmationDialog
        isOpen={showConfirm}
        onClose={() => setShowConfirm(false)}
        onConfirm={handleConfirmTour}
        title="Request a Tour"
        message="Would you like to speak with our leasing manager and schedule a private tour of our available suites?"
      />

      <Toast
        isVisible={toast.visible}
        message={toast.message}
        type={toast.type}
        onClose={() => setToast({ ...toast, visible: false })}
      />
    </section>
  );
}
