import { useEffect, useState } from "react";
import { useLocation } from "wouter";
import { 
  useGetCurrentUser, 
  useGetDashboardStats,
  useListBookings,
  useUpdateBooking
} from "@/lib/api-client";
import { isAuthenticated, removeToken } from "@/lib/auth";
import { MainLayout } from "@/components/layout/MainLayout";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { format } from "date-fns";

export default function Admin() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  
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

  // Redirect if not admin
  useEffect(() => {
    if (user && user.role !== "ADMIN") {
      setLocation("/dashboard");
    }
  }, [user, setLocation]);

  const { data: stats, refetch: refetchStats } = useGetDashboardStats({
    query: { enabled: user?.role === "ADMIN" }
  });

  const { data: bookings, refetch: refetchBookings } = useListBookings({
    query: { enabled: user?.role === "ADMIN" }
  });

  const updateBooking = useUpdateBooking();

  const handleStatusChange = (bookingId: number, status: string) => {
    updateBooking.mutate(
      {
        id: bookingId,
        data: { status }
      },
      {
        onSuccess: () => {
          toast({ title: "Status Updated", description: "Booking status changed successfully." });
          refetchBookings();
          refetchStats();
        }
      }
    );
  };

  if (isUserLoading || !user || user.role !== "ADMIN") {
    return <MainLayout><div className="flex justify-center py-32"><div className="animate-pulse w-8 h-8 bg-primary rounded-full" /></div></MainLayout>;
  }

  return (
    <MainLayout>
      <div className="container mx-auto px-6 py-12">
        <div className="mb-12">
          <h1 className="text-4xl font-serif text-white mb-2">Admin Command Center</h1>
          <p className="text-muted-foreground uppercase tracking-widest text-xs">Overview & Management</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
          <div className="bg-card border border-white/5 p-6">
            <p className="text-xs uppercase tracking-widest text-muted-foreground mb-2">Total Inquiries</p>
            <p className="text-4xl font-serif text-white">{stats?.totalBookings || 0}</p>
          </div>
          <div className="bg-card border border-white/5 p-6">
            <p className="text-xs uppercase tracking-widest text-yellow-500/80 mb-2">Pending</p>
            <p className="text-4xl font-serif text-white">{stats?.pendingBookings || 0}</p>
          </div>
          <div className="bg-card border border-white/5 p-6">
            <p className="text-xs uppercase tracking-widest text-green-500/80 mb-2">Confirmed</p>
            <p className="text-4xl font-serif text-white">{stats?.confirmedBookings || 0}</p>
          </div>
          <div className="bg-card border border-white/5 p-6">
            <p className="text-xs uppercase tracking-widest text-blue-500/80 mb-2">Completed</p>
            <p className="text-4xl font-serif text-white">{stats?.completedBookings || 0}</p>
          </div>
        </div>

        {/* Bookings Management */}
        <div className="bg-card border border-white/5">
          <div className="p-6 border-b border-white/5 flex justify-between items-center">
            <h2 className="font-serif text-2xl text-white">All Bookings</h2>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-white/5 text-xs uppercase tracking-widest text-muted-foreground bg-background/50">
                  <th className="p-4 font-normal">Client</th>
                  <th className="p-4 font-normal">Event Type</th>
                  <th className="p-4 font-normal">Date</th>
                  <th className="p-4 font-normal">Budget</th>
                  <th className="p-4 font-normal">Status</th>
                  <th className="p-4 font-normal text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {bookings?.map((booking) => (
                  <tr key={booking.id} className="border-b border-white/5 hover:bg-white/[0.02]">
                    <td className="p-4">
                      <p className="text-white font-medium text-sm">{booking.clientName}</p>
                      <p className="text-xs text-muted-foreground">{booking.clientEmail}</p>
                    </td>
                    <td className="p-4 text-sm text-white/80">{booking.eventType}</td>
                    <td className="p-4 text-sm text-white/80">{format(new Date(booking.eventDate), "MMM d, yyyy")}</td>
                    <td className="p-4 text-sm text-white/80">{booking.budget}</td>
                    <td className="p-4">
                      <Select 
                        defaultValue={booking.status} 
                        onValueChange={(val) => handleStatusChange(booking.id, val)}
                        disabled={updateBooking.isPending}
                      >
                        <SelectTrigger className="h-8 text-xs uppercase tracking-widest border-white/10 w-[140px]">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="PENDING">Pending</SelectItem>
                          <SelectItem value="CONFIRMED">Confirmed</SelectItem>
                          <SelectItem value="COMPLETED">Completed</SelectItem>
                          <SelectItem value="CANCELLED">Cancelled</SelectItem>
                        </SelectContent>
                      </Select>
                    </td>
                    <td className="p-4 text-right">
                      {/* Normally would link to a specific admin view of the booking to chat, but keeping it simple */}
                      <Button variant="outline" size="sm" className="h-8 text-xs uppercase tracking-widest border-white/10">
                        Details
                      </Button>
                    </td>
                  </tr>
                ))}
                {bookings?.length === 0 && (
                  <tr>
                    <td colSpan={6} className="p-8 text-center text-muted-foreground text-sm uppercase tracking-widest">
                      No bookings found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
