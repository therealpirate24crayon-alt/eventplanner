import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MainLayout } from "@/components/layout/MainLayout";
import { useListPortfolio } from "@/lib/api-client";

const cherryBlossomImg = "/cherry-blossom-festival.jpg";
const fitIndiaImg = "/fit-india-event.jpg";

export default function Portfolio() {
  const [activeCategory, setActiveCategory] = useState<string>("All");
  
  const { data: apiItems, isLoading } = useListPortfolio({ 
    category: activeCategory !== "All" ? activeCategory : undefined 
  });

  const categories = ["All", "Corporate", "Wedding", "Festival", "Gala"];

  // Merge real photos with generated ones
  const staticItems = [
    { id: 'static1', title: 'Cherry Blossom Festival', category: 'Festival', imageUrl: cherryBlossomImg, description: 'Large-scale festival management with high-profile performances.' },
    { id: 'static2', title: 'Fit India Movement', category: 'Corporate', imageUrl: fitIndiaImg, description: 'Stadium event execution for thousands of attendees.' },
    { id: 'static3', title: 'Global Tech Summit', category: 'Corporate', imageUrl: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&q=80', description: 'Luxury corporate convention with dramatic lighting and modern stage design.' },
    { id: 'static4', title: 'Royal Heritage Wedding', category: 'Wedding', imageUrl: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=800&q=80', description: 'Extravagant ballroom wedding reception with opulent floral arrangements.' },
    { id: 'static5', title: 'Midnight Charity Gala', category: 'Gala', imageUrl: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=800&q=80', description: 'Exclusive private dinner with elegant table settings and dramatic ambiance.' },
    { id: 'static6', title: 'Myntra Glam Fest Tour', category: 'Corporate', imageUrl: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=800&q=80', description: 'Multi-city brand activation tour with fashion showcases across India.' },
  ];

  const allItems = [...staticItems, ...(apiItems || [])];
  
  const filteredItems = activeCategory === "All" 
    ? allItems 
    : allItems.filter(item => item.category === activeCategory);

  return (
    <MainLayout>
      <div className="py-20">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h1 className="text-5xl md:text-6xl font-serif text-white mb-6">Our Masterpieces</h1>
            <p className="text-muted-foreground max-w-2xl mx-auto uppercase tracking-widest text-sm">
              A curated selection of our finest event architectures.
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-4 mb-16">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-6 py-2 rounded-none border text-xs uppercase tracking-widest transition-all duration-300 ${
                  activeCategory === cat 
                    ? "bg-primary border-primary text-primary-foreground" 
                    : "bg-transparent border-white/10 text-white/70 hover:border-primary/50 hover:text-white"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[1, 2, 3, 4, 5, 6].map(i => (
                <div key={i} className="aspect-[4/5] bg-card animate-pulse border border-white/5" />
              ))}
            </div>
          ) : (
            <motion.div 
              layout
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              <AnimatePresence>
                {filteredItems.map((item) => (
                  <motion.div
                    key={item.id}
                    layout
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.4 }}
                    className="group relative aspect-[4/5] overflow-hidden bg-card border border-white/5 cursor-pointer"
                  >
                    <img 
                      src={item.imageUrl} 
                      alt={item.title}
                      className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-500" />
                    
                    <div className="absolute inset-0 p-8 flex flex-col justify-end translate-y-8 group-hover:translate-y-0 transition-transform duration-500">
                      <span className="text-primary uppercase tracking-widest text-xs mb-3 font-semibold tracking-[0.2em]">{item.category}</span>
                      <h3 className="font-serif text-3xl text-white mb-3">{item.title}</h3>
                      <p className="text-white/70 text-sm line-clamp-2 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                        {item.description}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          )}
          
          {filteredItems.length === 0 && !isLoading && (
            <div className="text-center py-32 text-muted-foreground uppercase tracking-widest">
              No events found in this category.
            </div>
          )}
        </div>
      </div>
    </MainLayout>
  );
}
