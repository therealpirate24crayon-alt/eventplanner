import { useEffect, useState, useRef } from "react";
import { useLocation } from "wouter";
import { 
  useGetCurrentUser, 
  useListBookings, 
  useListMessages, 
  useSendMessage 
} from "@/lib/api-client";
import { isAuthenticated, removeToken } from "@/lib/auth";
import { MainLayout } from "@/components/layout/MainLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { format } from "date-fns";

export default function Dashboard() {
  const [, setLocation] = useLocation();
  const [activeBookingId, setActiveBookingId] = useState<number | null>(null);
  const [message, setMessage] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);

  // Check auth immediately
  useEffect(() => {
    if (!isAuthenticated()) {
      setLocation("/login");
    }
  }, [setLocation]);

  const { data: user, isLoading: isUserLoading } = useGetCurrentUser({
    query: {
      enabled: isAuthenticated(),
      retry: false,
      onError: () => {
        removeToken();
        setLocation("/login");
      }
    }
  });

  const { data: bookings } = useListBookings({
    query: {
      enabled: !!user,
    }
  });

  // Automatically select first booking if available
  useEffect(() => {
    if (bookings?.length && !activeBookingId) {
      setActiveBookingId(bookings[0].id);
    }
  }, [bookings, activeBookingId]);

  const { data: messages, refetch: refetchMessages } = useListMessages(activeBookingId!, {
    query: {
      enabled: !!activeBookingId,
      refetchInterval: 3000 // Poll every 3 seconds for real-time feel
    }
  });

  const sendMessage = useSendMessage();

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim() || !activeBookingId || !user) return;

    const content = message;
    setMessage("");

    sendMessage.mutate(
      {
        data: {
          bookingId: activeBookingId,
          senderName: user.name,
          senderRole: "CLIENT",
          content: content
        }
      },
      {
        onSuccess: () => {
          refetchMessages();
        }
      }
    );
  };

  // Scroll to bottom of chat
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  if (isUserLoading) {
    return <MainLayout><div className="flex justify-center py-32"><div className="animate-pulse w-8 h-8 bg-primary rounded-full" /></div></MainLayout>;
  }

  if (!user) return null;

  const activeBooking = bookings?.find(b => b.id === activeBookingId);

  return (
    <MainLayout>
      <div className="container mx-auto px-6 py-12 h-[calc(100vh-5rem)] flex flex-col">
        <div className="mb-8 flex justify-between items-end">
          <div>
            <h1 className="text-4xl font-serif text-white mb-2">Welcome, {user.name}</h1>
            <p className="text-muted-foreground uppercase tracking-widest text-xs">Client Portal</p>
          </div>
          {user.role === "ADMIN" && (
            <Button variant="outline" onClick={() => setLocation("/admin")} className="border-primary text-primary">
              Admin Panel
            </Button>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 flex-1 min-h-0">
          {/* Left Column: Bookings List */}
          <div className="lg:col-span-1 bg-card border border-white/5 flex flex-col overflow-hidden">
            <div className="p-6 border-b border-white/5 bg-white/[0.02]">
              <h2 className="font-serif text-xl text-white">Your Events</h2>
            </div>
            <ScrollArea className="flex-1">
              <div className="p-4 space-y-4">
                {bookings?.length === 0 ? (
                  <div className="text-center p-8 text-muted-foreground text-sm uppercase tracking-widest">
                    No active inquiries
                  </div>
                ) : (
                  bookings?.map(booking => (
                    <button
                      key={booking.id}
                      onClick={() => setActiveBookingId(booking.id)}
                      className={`w-full text-left p-5 border transition-all ${
                        activeBookingId === booking.id 
                          ? "bg-primary/10 border-primary/50" 
                          : "bg-background/50 border-white/5 hover:border-white/20"
                      }`}
                    >
                      <div className="flex justify-between items-start mb-2">
                        <h3 className="font-serif text-lg text-white">{booking.eventType}</h3>
                        <span className={`text-[10px] uppercase tracking-widest px-2 py-1 ${
                          booking.status === 'CONFIRMED' ? 'bg-green-500/20 text-green-400' :
                          booking.status === 'COMPLETED' ? 'bg-blue-500/20 text-blue-400' :
                          'bg-yellow-500/20 text-yellow-400'
                        }`}>
                          {booking.status}
                        </span>
                      </div>
                      <p className="text-sm text-muted-foreground mb-1">{format(new Date(booking.eventDate), "MMMM d, yyyy")}</p>
                      <p className="text-xs text-white/50 uppercase tracking-widest">{booking.guestCount} Guests</p>
                    </button>
                  ))
                )}
              </div>
            </ScrollArea>
          </div>

          {/* Right Column: Chat & Details */}
          <div className="lg:col-span-2 bg-card border border-white/5 flex flex-col overflow-hidden">
            {activeBooking ? (
              <>
                <div className="p-6 border-b border-white/5 bg-white/[0.02] flex justify-between items-center">
                  <div>
                    <h2 className="font-serif text-xl text-white">Concierge Chat</h2>
                    <p className="text-xs text-muted-foreground uppercase tracking-widest mt-1">
                      Event: {activeBooking.eventType}
                    </p>
                  </div>
                </div>
                
                <div 
                  ref={scrollRef}
                  className="flex-1 overflow-y-auto p-6 space-y-6"
                >
                  <div className="text-center">
                    <span className="text-xs text-muted-foreground uppercase tracking-widest bg-background/50 px-4 py-1 border border-white/5">
                      Chat started
                    </span>
                  </div>
                  
                  {/* Initial Inquiry Message */}
                  <div className="flex justify-end">
                    <div className="bg-primary/20 border border-primary/30 p-4 max-w-[80%]">
                      <p className="text-xs text-primary uppercase tracking-widest mb-2 font-semibold">Initial Inquiry</p>
                      <p className="text-sm text-white/90 whitespace-pre-wrap">{activeBooking.message}</p>
                    </div>
                  </div>

                  {messages?.map((msg) => {
                    const isClient = msg.senderRole === "CLIENT";
                    return (
                      <div key={msg.id} className={`flex ${isClient ? "justify-end" : "justify-start"}`}>
                        <div className={`p-4 max-w-[80%] ${
                          isClient 
                            ? "bg-background/80 border border-white/10" 
                            : "bg-white/5 border border-white/10"
                        }`}>
                          <div className="flex justify-between items-center gap-4 mb-2">
                            <p className="text-xs uppercase tracking-widest font-semibold text-primary">
                              {msg.senderName} {msg.senderRole === "ADMIN" && "(Coordinator)"}
                            </p>
                            <span className="text-[10px] text-muted-foreground">
                              {format(new Date(msg.createdAt), "HH:mm")}
                            </span>
                          </div>
                          <p className="text-sm text-white/90 whitespace-pre-wrap">{msg.content}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="p-4 border-t border-white/5 bg-background/50">
                  <form onSubmit={handleSendMessage} className="flex gap-4">
                    <Input 
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Type a message or upload inspiration links..." 
                      className="bg-card border-white/10 h-12 flex-1"
                    />
                    <Button 
                      type="submit" 
                      className="h-12 px-8 uppercase tracking-widest"
                      disabled={sendMessage.isPending || !message.trim()}
                    >
                      Send
                    </Button>
                  </form>
                </div>
              </>
            ) : (
              <div className="flex-1 flex items-center justify-center text-muted-foreground uppercase tracking-widest text-sm p-8 text-center">
                Select an event to view details and chat with your coordinator.
              </div>
            )}
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
