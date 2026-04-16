import { motion } from "motion/react";
import { Shield, Clock, DollarSign, Sparkles, UserCheck, Zap } from "lucide-react";

const benefits = [
  {
    icon: Shield,
    title: "Be Your Own Boss",
    description: "Take full control of your career. Set your own hours, choose your own products, and keep 100% of your earnings."
  },
  {
    icon: UserCheck,
    title: "Personal Brand",
    description: "Your suite is your canvas. Customize your space to reflect your unique aesthetic and professional identity."
  },
  {
    icon: Zap,
    title: "Total Independence",
    description: "No more salon drama or commission splits. You make the rules and you reap the rewards of your hard work."
  },
  {
    icon: Clock,
    title: "Ultimate Flexibility",
    description: "Work when it suits you and your clients. Our secure facilities offer 24/7 access for your convenience."
  }
];

export default function Benefits() {
  return (
    <section id="benefits" className="py-24 bg-white border-t border-editorial-border">
      <div className="max-w-[1440px] mx-auto px-8 md:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center mb-20">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-[2px] text-editorial-accent mb-4 block">
              The Professional Advantage
            </span>
            <h2 className="text-4xl md:text-6xl font-serif text-editorial-ink mb-8 leading-tight tracking-[-1px]">
              Freedom to create, <br />
              <span className="italic text-editorial-accent">power to grow.</span>
            </h2>
          </div>
          <p className="text-lg text-editorial-ink-light leading-relaxed max-w-xl">
            Favour Suites provides the infrastructure, you provide the talent. 
            We've built a premium environment where independent beauty entrepreneurs 
            can thrive without the overhead of a traditional salon.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {benefits.map((benefit, index) => (
            <motion.div
              key={benefit.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group"
            >
              <div className="w-14 h-14 flex items-center justify-center border border-editorial-border text-editorial-accent mb-6 group-hover:bg-editorial-ink group-hover:text-white group-hover:border-editorial-ink transition-all duration-300">
                <benefit.icon size={24} strokeWidth={1.5} />
              </div>
              <h3 className="text-xl font-serif text-editorial-ink mb-4">{benefit.title}</h3>
              <p className="text-sm text-editorial-ink-light leading-relaxed font-normal">
                {benefit.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
