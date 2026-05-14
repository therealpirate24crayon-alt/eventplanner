import { Link, useLocation } from "wouter";
import { useGetCurrentUser } from "@/lib/api-client";
import { isAuthenticated, removeToken } from "@/lib/auth";
import { Button } from "@/components/ui/button";

export function Navbar() {
  const [location, setLocation] = useLocation();
  const { data: user } = useGetCurrentUser({
    query: {
      enabled: isAuthenticated(),
      retry: false
    }
  });

  const handleLogout = () => {
    removeToken();
    setLocation("/");
  };

  const isAuth = isAuthenticated();

  return (
    <nav className="fixed top-0 w-full z-50 border-b border-white/5 bg-background/80 backdrop-blur-md">
      <div className="container mx-auto px-6 h-20 flex items-center justify-between">
        <Link href="/" className="font-serif text-2xl tracking-widest text-primary">
          SYNCEVE
        </Link>
        
        <div className="hidden md:flex items-center gap-8 text-sm uppercase tracking-wider text-muted-foreground">
          <Link href="/" className="hover:text-primary transition-colors">Home</Link>
          <Link href="/portfolio" className="hover:text-primary transition-colors">Portfolio</Link>
          <Link href="/book" className="hover:text-primary transition-colors">Inquire</Link>
        </div>

        <div className="flex items-center gap-4">
          {isAuth ? (
            <>
              <Link href={user?.role === "ADMIN" ? "/admin" : "/dashboard"} className="text-sm uppercase tracking-wider hover:text-primary transition-colors">
                Dashboard
              </Link>
              <Button variant="outline" onClick={handleLogout} className="border-white/10 hover:bg-white/5 uppercase tracking-wider text-xs">
                Logout
              </Button>
            </>
          ) : (
            <Link href="/login" className="text-sm uppercase tracking-wider hover:text-primary transition-colors">
              Client Portal
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
}
