import { Link } from "wouter";

export function Footer() {
  return (
    <footer className="border-t border-white/5 bg-background py-16 mt-auto">
      <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="col-span-1 md:col-span-2">
          <Link href="/" className="font-serif text-3xl tracking-widest text-primary block mb-6">
            SYNCEVE
          </Link>
          <p className="text-muted-foreground max-w-md">
            Architecting unforgettable moments. We specialize in luxury corporate events, extravagant weddings, and world-class festivals.
          </p>
        </div>
        
        <div>
          <h4 className="font-sans uppercase tracking-widest text-sm mb-6 text-white">Sitemap</h4>
          <ul className="space-y-4 text-muted-foreground text-sm">
            <li><Link href="/" className="hover:text-primary transition-colors">Home</Link></li>
            <li><Link href="/portfolio" className="hover:text-primary transition-colors">Portfolio</Link></li>
            <li><Link href="/book" className="hover:text-primary transition-colors">Inquire</Link></li>
          </ul>
        </div>
        
        <div>
          <h4 className="font-sans uppercase tracking-widest text-sm mb-6 text-white">Connect</h4>
          <ul className="space-y-4 text-muted-foreground text-sm">
            <li><Link href="/login" className="hover:text-primary transition-colors">Client Portal</Link></li>
            <li><a href="mailto:hello@synceve.com" className="hover:text-primary transition-colors">hello@synceve.com</a></li>
            <li><span className="hover:text-primary transition-colors cursor-pointer">+91 98765 43210</span></li>
          </ul>
        </div>
      </div>
      <div className="container mx-auto px-6 mt-16 pt-8 border-t border-white/5 text-center text-xs text-muted-foreground uppercase tracking-widest">
        &copy; {new Date().getFullYear()} SyncEve Luxury Events. All rights reserved.
      </div>
    </footer>
  );
}
