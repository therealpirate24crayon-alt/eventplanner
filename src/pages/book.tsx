import { useEffect } from "react";
import { Link, useLocation } from "wouter";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useCreateBooking } from "@/lib/api-client";
import { MainLayout } from "@/components/layout/MainLayout";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { motion } from "framer-motion";

const formSchema = z.object({
  clientName: z.string().min(2, "Name is required"),
  clientEmail: z.string().email("Invalid email address"),
  clientPhone: z.string().optional(),
  eventType: z.string().min(1, "Event type is required"),
  eventDate: z.string().min(1, "Event date is required"),
  guestCount: z.coerce.number().min(1, "Guest count is required"),
  budget: z.string().min(1, "Budget is required"),
  message: z.string().min(10, "Please provide some details about your event"),
});

export default function Book() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const createBooking = useCreateBooking();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      clientName: "",
      clientEmail: "",
      clientPhone: "",
      eventType: "",
      eventDate: "",
      guestCount: 50,
      budget: "",
      message: "",
    },
  });

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  function onSubmit(values: z.infer<typeof formSchema>) {
    createBooking.mutate(
      { data: values },
      {
        onSuccess: () => {
          toast({ 
            title: "Inquiry Received", 
            description: "Our luxury concierge will contact you within 24 hours." 
          });
          setLocation("/");
        },
        onError: () => {
          toast({
            variant: "destructive",
            title: "Submission Failed",
            description: "Please try again later or contact us directly.",
          });
        },
      }
    );
  }

  return (
    <MainLayout>
      <div className="py-20 px-6 max-w-4xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl md:text-5xl font-serif mb-4 text-white">Inquire</h1>
          <p className="text-muted-foreground uppercase tracking-widest text-sm max-w-xl mx-auto">
            Share your vision. Let us architect an unforgettable experience tailored to your exact specifications.
          </p>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="bg-card border border-white/5 p-8 md:p-12 shadow-2xl relative"
        >
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary to-transparent opacity-30" />
          
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <FormField
                  control={form.control}
                  name="clientName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="uppercase text-xs tracking-wider text-muted-foreground">Full Name</FormLabel>
                      <FormControl>
                        <Input placeholder="Your Name" className="bg-background/50 border-white/10 h-12" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                
                <FormField
                  control={form.control}
                  name="clientEmail"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="uppercase text-xs tracking-wider text-muted-foreground">Email Address</FormLabel>
                      <FormControl>
                        <Input placeholder="email@example.com" type="email" className="bg-background/50 border-white/10 h-12" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                
                <FormField
                  control={form.control}
                  name="clientPhone"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="uppercase text-xs tracking-wider text-muted-foreground">Phone Number (Optional)</FormLabel>
                      <FormControl>
                        <Input placeholder="+1 (555) 000-0000" className="bg-background/50 border-white/10 h-12" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="eventType"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="uppercase text-xs tracking-wider text-muted-foreground">Event Type</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger className="bg-background/50 border-white/10 h-12">
                            <SelectValue placeholder="Select Event Type" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="Corporate">Corporate Event</SelectItem>
                          <SelectItem value="Wedding">Luxury Wedding</SelectItem>
                          <SelectItem value="Festival">Festival / Concert</SelectItem>
                          <SelectItem value="Gala">Private Gala</SelectItem>
                          <SelectItem value="Other">Other</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="eventDate"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="uppercase text-xs tracking-wider text-muted-foreground">Estimated Date</FormLabel>
                      <FormControl>
                        <Input type="date" className="bg-background/50 border-white/10 h-12" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="guestCount"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="uppercase text-xs tracking-wider text-muted-foreground">Estimated Guests</FormLabel>
                      <FormControl>
                        <Input type="number" min="1" className="bg-background/50 border-white/10 h-12" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="budget"
                  render={({ field }) => (
                    <FormItem className="md:col-span-2">
                      <FormLabel className="uppercase text-xs tracking-wider text-muted-foreground">Budget Range</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger className="bg-background/50 border-white/10 h-12">
                            <SelectValue placeholder="Select Budget Range" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="$10k - $50k">$10k - $50k</SelectItem>
                          <SelectItem value="$50k - $100k">$50k - $100k</SelectItem>
                          <SelectItem value="$100k - $500k">$100k - $500k</SelectItem>
                          <SelectItem value="$500k+">$500k+</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="message"
                  render={({ field }) => (
                    <FormItem className="md:col-span-2">
                      <FormLabel className="uppercase text-xs tracking-wider text-muted-foreground">Vision & Details</FormLabel>
                      <FormControl>
                        <Textarea 
                          placeholder="Tell us about your vision, location preferences, and any specific requirements..." 
                          className="bg-background/50 border-white/10 min-h-[150px] resize-none" 
                          {...field} 
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <div className="pt-4 border-t border-white/5 flex justify-end">
                <Button 
                  type="submit" 
                  size="lg"
                  className="uppercase tracking-widest font-semibold px-12 h-14" 
                  disabled={createBooking.isPending}
                >
                  {createBooking.isPending ? "Submitting..." : "Submit Inquiry"}
                </Button>
              </div>
            </form>
          </Form>
        </motion.div>
      </div>
    </MainLayout>
  );
}
