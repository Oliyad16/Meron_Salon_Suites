import { motion } from "motion/react";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import ConfirmationDialog from "./ui/ConfirmationDialog";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const navItems = [
    { name: "The Experience", href: "#benefits", group: "pros" },
    { name: "Rent a Suite", href: "#leasing", group: "pros" },
    { name: "Book a Service", href: "#directory", group: "clients" },
    { name: "Contact", href: "#contact", group: "both" },
  ];

  const handleBookTour = () => {
    window.location.hash = "contact";
  };

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-editorial-bg border-b border-editorial-border">
      <div className="max-w-[1440px] mx-auto px-8 md:px-16">
        <div className="flex justify-between items-center h-20">
          <div className="flex-shrink-0 flex items-center">
            <span className="text-2xl font-serif font-bold tracking-tight uppercase text-editorial-ink">
              Favour <span className="text-editorial-accent">Suites</span>
            </span>
          </div>
          
          <div className="hidden md:block">
            <div className="flex items-center space-x-10">
              <div className="flex items-center space-x-6 border-r border-editorial-border pr-10">
                <span className="text-[9px] font-bold uppercase tracking-[2px] text-editorial-accent opacity-50">Professionals</span>
                {navItems.filter(i => i.group === 'pros').map((item) => (
                  <a
                    key={item.name}
                    href={item.href}
                    className="text-[12px] font-semibold uppercase tracking-[1px] text-editorial-ink hover:text-editorial-accent transition-colors duration-300"
                  >
                    {item.name}
                  </a>
                ))}
              </div>
              <div className="flex items-center space-x-6">
                <span className="text-[9px] font-bold uppercase tracking-[2px] text-editorial-accent opacity-50">Clients</span>
                {navItems.filter(i => i.group === 'clients').map((item) => (
                  <a
                    key={item.name}
                    href={item.href}
                    className="text-[12px] font-semibold uppercase tracking-[1px] text-editorial-ink hover:text-editorial-accent transition-colors duration-300"
                  >
                    {item.name}
                  </a>
                ))}
                <button 
                  onClick={() => setShowConfirm(true)}
                  className="btn-editorial bg-editorial-ink text-white text-[10px] py-2 px-4"
                >
                  Book Tour
                </button>
              </div>
            </div>
          </div>

          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-editorial-ink hover:text-editorial-accent transition-colors"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <motion.div
        initial={false}
        animate={isOpen ? { height: "auto", opacity: 1 } : { height: 0, opacity: 0 }}
        className="md:hidden overflow-hidden bg-editorial-bg border-b border-editorial-border"
      >
        <div className="px-8 pt-2 pb-6 space-y-1">
          <div className="py-4 border-b border-editorial-border/50">
            <span className="text-[9px] font-bold uppercase tracking-[2px] text-editorial-accent opacity-50 block mb-2">For Professionals</span>
            {navItems.filter(i => i.group === 'pros').map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="block py-2 text-[13px] font-semibold uppercase tracking-[1px] text-editorial-ink hover:text-editorial-accent transition-colors"
                onClick={() => setIsOpen(false)}
              >
                {item.name}
              </a>
            ))}
          </div>
          <div className="py-4">
            <span className="text-[9px] font-bold uppercase tracking-[2px] text-editorial-accent opacity-50 block mb-2">For Clients</span>
            {navItems.filter(i => i.group === 'clients').map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="block py-2 text-[13px] font-semibold uppercase tracking-[1px] text-editorial-ink hover:text-editorial-accent transition-colors"
                onClick={() => setIsOpen(false)}
              >
                {item.name}
              </a>
            ))}
            <button
              onClick={() => {
                setIsOpen(false);
                setShowConfirm(true);
              }}
              className="block w-full text-left py-4 text-[13px] font-bold uppercase tracking-[1px] text-editorial-accent"
            >
              Book a Tour
            </button>
          </div>
        </div>
      </motion.div>

      <ConfirmationDialog
        isOpen={showConfirm}
        onClose={() => setShowConfirm(false)}
        onConfirm={handleBookTour}
        title="Schedule a Tour"
        message="Would you like to proceed to our contact section to schedule a private tour of our luxury suites?"
      />
    </nav>
  );
}
