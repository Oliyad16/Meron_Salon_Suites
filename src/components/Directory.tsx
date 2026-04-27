import { motion } from "motion/react";
import { ExternalLink, Instagram } from "lucide-react";
import { useState } from "react";
import Modal from "./ui/Modal";
import Toast from "./ui/Toast";

const stylists = [
  { 
    id: 1, 
    name: "Elena Rossi", 
    specialty: "Master Colorist", 
    bio: "Specializing in luxury hair care and bespoke styling experiences with over 15 years in the industry.",
    services: ["Balayage", "Color Correction", "Precision Cuts"],
    portfolio: [
      "https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1560869713-7d0a29430803?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&q=80&w=800"
    ],
    image: "https://images.unsplash.com/photo-1595959183082-7b570b7e1e6b?auto=format&fit=crop&q=80&w=600&h=800"
  },
  { 
    id: 2, 
    name: "Julian Thorne", 
    specialty: "Creative Director", 
    bio: "Expert in architectural cuts and avant-garde hair design for the modern individual.",
    services: ["Editorial Styling", "Texture Cuts", "Bridal Hair"],
    portfolio: [
      "https://images.unsplash.com/photo-1560869713-da76ae90b021?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1559599101-f09722fb4948?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?auto=format&fit=crop&q=80&w=800"
    ],
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=600&h=800"
  },
  { 
    id: 3, 
    name: "Marcus Vane", 
    specialty: "Skin Specialist", 
    bio: "Dedicated to holistic skin health and advanced facial treatments using premium organic products.",
    services: ["HydraFacial", "Chemical Peels", "Dermaplaning"],
    portfolio: [
      "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?auto=format&fit=crop&q=80&w=800"
    ],
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=600&h=800"
  },
];

export default function Directory() {
  const [selectedStylist, setSelectedStylist] = useState<typeof stylists[0] | null>(null);
  const [toast, setToast] = useState({ visible: false, message: "" });

  const handleBookAppointment = (stylistName: string) => {
    const contactSection = document.getElementById("contact");
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: "smooth" });
      // Pre-fill the message field after a short delay for scroll
      setTimeout(() => {
        const messageField = document.getElementById("message") as HTMLTextAreaElement | null;
        if (messageField) {
          messageField.value = `Hi, I'd like to book an appointment with ${stylistName}. `;
          messageField.focus();
          // Trigger React's onChange
          const nativeInputValueSetter = Object.getOwnPropertyDescriptor(
            window.HTMLTextAreaElement.prototype, "value"
          )?.set;
          nativeInputValueSetter?.call(messageField, `Hi, I'd like to book an appointment with ${stylistName}. `);
          messageField.dispatchEvent(new Event("input", { bubbles: true }));
        }
      }, 800);
    }
    setToast({ visible: true, message: `Scrolling to contact — mention ${stylistName} in your message!` });
  };

  return (
    <section id="directory" className="py-24 bg-editorial-bg border-t border-editorial-border">
      <div className="max-w-[1440px] mx-auto px-8 md:px-16">
        <div className="text-center mb-16">
          <span className="text-[11px] font-bold uppercase tracking-[2px] text-editorial-accent mb-4 block">
            The Directory
          </span>
          <h2 className="text-4xl md:text-5xl font-serif text-editorial-ink">
            Find Your Professional
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-16">
          {stylists.map((stylist, i) => (
            <motion.div 
              key={stylist.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="group"
            >
              <div className="aspect-[3/4] overflow-hidden bg-editorial-border mb-8 relative">
                <img
                  src={stylist.image}
                  alt={stylist.name}
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute bottom-0 left-0 w-full p-6 translate-y-full group-hover:translate-y-0 transition-transform duration-500 bg-editorial-ink/90 backdrop-blur-sm">
                  <div className="flex gap-4">
                    <button 
                      onClick={() => setSelectedStylist(stylist)}
                      className="text-white hover:text-editorial-accent transition-colors flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest"
                    >
                      View Portfolio <ExternalLink size={12} />
                    </button>
                    <a href="#" className="text-white hover:text-editorial-accent transition-colors flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest">
                      Instagram <Instagram size={12} />
                    </a>
                  </div>
                </div>
              </div>
              
              <div className="flex justify-between items-start mb-4">
                <div>
                  <button 
                    onClick={() => setSelectedStylist(stylist)}
                    className="text-2xl font-serif text-editorial-ink mb-1 hover:text-editorial-accent transition-colors text-left"
                  >
                    {stylist.name}
                  </button>
                  <p className="text-[10px] uppercase tracking-[2px] font-bold text-editorial-accent">{stylist.specialty}</p>
                </div>
              </div>
              
              <p className="text-sm text-editorial-ink-light leading-relaxed mb-6">
                {stylist.bio}
              </p>
              
              <div className="mb-8">
                <h4 className="text-[10px] uppercase tracking-widest font-bold text-editorial-ink mb-3">Services</h4>
                <div className="flex flex-wrap gap-2">
                  {stylist.services.map(service => (
                    <span key={service} className="text-[10px] px-3 py-1 bg-white border border-editorial-border text-editorial-ink-light">
                      {service}
                    </span>
                  ))}
                </div>
              </div>
              
              <button
                onClick={() => handleBookAppointment(stylist.name)}
                className="w-full btn-editorial btn-editorial-primary"
              >
                Book Appointment
              </button>
            </motion.div>
          ))}
        </div>
      </div>

      <Modal
        isOpen={!!selectedStylist}
        onClose={() => setSelectedStylist(null)}
        title={selectedStylist?.name}
      >
        {selectedStylist && (
          <div className="space-y-12">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-start">
              <div className="aspect-[3/4] overflow-hidden bg-editorial-border">
                <img
                  src={selectedStylist.image}
                  alt={selectedStylist.name}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div>
                <span className="text-[10px] uppercase tracking-[2px] font-bold text-editorial-accent mb-2 block">
                  {selectedStylist.specialty}
                </span>
                <h3 className="text-3xl font-serif text-editorial-ink mb-6">{selectedStylist.name}</h3>
                <p className="text-editorial-ink-light leading-relaxed mb-8">
                  {selectedStylist.bio}
                </p>
                
                <div className="mb-8">
                  <h4 className="text-[10px] uppercase tracking-widest font-bold text-editorial-ink mb-4">Services Offered</h4>
                  <div className="grid grid-cols-2 gap-3">
                    {selectedStylist.services.map(service => (
                      <div key={service} className="flex items-center gap-2 text-sm text-editorial-ink-light">
                        <div className="w-1 h-1 bg-editorial-accent rounded-full" />
                        {service}
                      </div>
                    ))}
                  </div>
                </div>

                <button
                  onClick={() => {
                    setSelectedStylist(null);
                    handleBookAppointment(selectedStylist.name);
                  }}
                  className="w-full btn-editorial bg-editorial-accent text-white py-4 hover:bg-editorial-accent/90 transition-colors"
                >
                  Book with {selectedStylist.name.split(' ')[0]}
                </button>
              </div>
            </div>

            <div>
              <h4 className="text-[10px] uppercase tracking-widest font-bold text-editorial-ink mb-8 text-center">Portfolio Gallery</h4>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {selectedStylist.portfolio.map((img, idx) => (
                  <div key={idx} className="aspect-square overflow-hidden bg-editorial-border group">
                    <img
                      src={img}
                      alt={`Portfolio ${idx + 1}`}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </Modal>

      <Toast
        isVisible={toast.visible}
        message={toast.message}
        type="success"
        onClose={() => setToast({ ...toast, visible: false })}
        duration={3000}
      />
    </section>
  );
}
