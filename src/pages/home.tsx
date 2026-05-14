import { useEffect } from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { MainLayout } from "@/components/layout/MainLayout";
import { Button } from "@/components/ui/button";
import { useListServices, useListPortfolio, useListTestimonials } from "@/lib/api-client";

const fitIndiaImg = "/fit-india-event.jpg";
const cherryBlossomImg = "/cherry-blossom-festival.jpg";
const cokeStudioVid = "/coke-studio-bharat.mp4";

export default function Home() {
  const { data: services } = useListServices();
  const { data: portfolioItems } = useListPortfolio({ category: undefined });
  const { data: testimonials } = useListTestimonials();

  // Fallback data in case API returns empty
  const displayServices = services?.length ? services : [
    { id: 1, name: "Corporate Galas", description: "Precision-engineered events for elite brands.", icon: "Briefcase", features: "Logistics, Branding" },
    { id: 2, name: "Luxury Weddings", description: "Bespoke celebrations architected with flawless detail.", icon: "Heart", features: "Design, Catering" },
    { id: 3, name: "Large-Scale Festivals", description: "Massive productions managed with surgical precision.", icon: "Music", features: "Permits, Security" }
  ];

  return (
    <MainLayout>
      {/* HERO SECTION */}
      <section className="relative h-screen min-h-[800px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-background/60 bg-gradient-to-t from-background via-background/40 to-transparent z-10 mix-blend-multiply" />
          <img 
            src={fitIndiaImg} 
            alt="Fit India Event at Sarusajai Stadium" 
            className="w-full h-full object-cover object-center opacity-80"
          />
        </div>
        
        <div className="container relative z-20 mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
          >
            <h2 className="text-primary font-sans uppercase tracking-[0.3em] text-sm md:text-base mb-6">
              Exclusive Event Architecture
            </h2>
            <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl text-white leading-tight mb-8 drop-shadow-2xl">
              Architecting <br className="hidden md:block" />
              <span className="italic text-white/90">the Unforgettable</span>
            </h1>
            <p className="text-lg md:text-xl text-white/80 max-w-2xl mx-auto mb-12 font-light tracking-wide">
              SyncEve crafts premium, high-converting experiences for corporate brands and high-net-worth individuals.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <Link href="/book">
                <Button size="lg" className="h-14 px-8 uppercase tracking-widest text-sm bg-primary text-primary-foreground hover:bg-primary/90 min-w-[200px]">
                  Inquire Now
                </Button>
              </Link>
              <Link href="/portfolio">
                <Button size="lg" variant="outline" className="h-14 px-8 uppercase tracking-widest text-sm border-white/20 text-white hover:bg-white/10 min-w-[200px]">
                  View Portfolio
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* VIDEO HIGHLIGHT SECTION */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-primary font-sans uppercase tracking-widest text-xs mb-4">World-Class Scale</h2>
              <h3 className="font-serif text-4xl md:text-5xl text-white mb-6">Coke Studio Bharat</h3>
              <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
                From intimate private galas to massive cultural phenomena, our team handles volunteer management, logistics, and execution with surgical precision.
              </p>
              <Link href="/portfolio">
                <span className="text-primary uppercase tracking-widest text-sm font-semibold hover:text-primary/80 transition-colors inline-flex items-center gap-2 cursor-pointer">
                  Discover Our Work <span className="text-lg">→</span>
                </span>
              </Link>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative aspect-[4/3] rounded-sm overflow-hidden border border-white/10 shadow-2xl"
            >
              <video 
                src={cokeStudioVid} 
                autoPlay 
                muted 
                loop 
                playsInline 
                className="w-full h-full object-cover"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* SERVICES SECTION */}
      <section className="py-24 bg-card border-y border-white/5">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-primary font-sans uppercase tracking-widest text-xs mb-4">Expertise</h2>
            <h3 className="font-serif text-4xl md:text-5xl text-white">Our Services</h3>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {displayServices?.map((service, idx) => (
              <motion.div 
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.2 }}
                className="p-8 border border-white/5 bg-background/50 hover:bg-white/[0.02] transition-colors group"
              >
                <h4 className="font-serif text-2xl text-white mb-4 group-hover:text-primary transition-colors">{service.name}</h4>
                <p className="text-muted-foreground leading-relaxed mb-6">{service.description}</p>
                <div className="h-[1px] w-12 bg-primary/50 mb-6" />
                <p className="text-xs uppercase tracking-widest text-white/50">{service.features}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED PORTFOLIO */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-6">
          <div className="flex justify-between items-end mb-16">
            <div>
              <h2 className="text-primary font-sans uppercase tracking-widest text-xs mb-4">The Gallery</h2>
              <h3 className="font-serif text-4xl md:text-5xl text-white">Featured Work</h3>
            </div>
            <Link href="/portfolio" className="hidden md:block">
              <Button variant="outline" className="uppercase tracking-widest text-xs border-white/20">View All</Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="group cursor-pointer relative overflow-hidden"
            >
              <div className="aspect-[4/5] overflow-hidden">
                <img 
                  src={cherryBlossomImg} 
                  alt="Cherry Blossom Festival" 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent flex flex-col justify-end p-8">
                <span className="text-primary uppercase tracking-widest text-xs mb-2">Festival</span>
                <h4 className="font-serif text-3xl text-white">Cherry Blossom Festival</h4>
              </div>
            </motion.div>
            
            <div className="grid grid-rows-2 gap-8">
               {portfolioItems?.slice(0, 2).map((item, idx) => (
                  <motion.div 
                    key={item.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.2 + (idx * 0.2) }}
                    className="group cursor-pointer relative overflow-hidden h-full"
                  >
                    <div className="absolute inset-0 overflow-hidden">
                      <img 
                        src={item.imageUrl} 
                        alt={item.title} 
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent flex flex-col justify-end p-8">
                      <span className="text-primary uppercase tracking-widest text-xs mb-2">{item.category}</span>
                      <h4 className="font-serif text-2xl text-white">{item.title}</h4>
                    </div>
                  </motion.div>
               ))}
               {!portfolioItems?.length && (
                  <div className="h-full bg-card border border-white/5 flex items-center justify-center text-muted-foreground uppercase tracking-widest text-sm p-8 text-center">
                    More premium events in our portfolio
                  </div>
               )}
            </div>
          </div>
          
          <div className="mt-12 text-center md:hidden">
            <Link href="/portfolio">
              <Button variant="outline" className="uppercase tracking-widest text-xs border-white/20 w-full">View All Work</Button>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="py-32 bg-primary/5 relative overflow-hidden border-t border-primary/20">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-10 mix-blend-overlay" />
        <div className="container mx-auto px-6 text-center relative z-10">
          <h2 className="font-serif text-5xl md:text-6xl text-white mb-8">Ready to Elevate <br /> Your Next Event?</h2>
          <p className="text-muted-foreground max-w-xl mx-auto mb-12 text-lg">
            Connect with our luxury concierge team to discuss your vision and requirements.
          </p>
          <Link href="/book">
            <Button size="lg" className="h-16 px-12 uppercase tracking-widest font-semibold text-sm bg-primary text-primary-foreground hover:bg-white hover:text-background transition-all duration-300">
              Book a Consultation
            </Button>
          </Link>
        </div>
      </section>
    </MainLayout>
  );
}
