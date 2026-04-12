import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Calendar } from '@/components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { format } from 'date-fns';
import { CalendarIcon, CheckCircle2, Star, Shield, CloudSun, Clock, MapPin, Users, Heart } from 'lucide-react';
import { cn } from '@/lib/utils';

// Assets
import logoImg from "@assets/bubba_logo_transparent.png";
import photo1 from "@assets/IMG_3071_1775994833171.jpeg";
import photo2 from "@assets/IMG_0023_1775994833171.jpeg";
import photo3 from "@assets/IMG_0938_1775994954666.jpeg";
import photo4 from "@assets/IMG_1734_1775994954666.jpeg";
import dimSmall from "@assets/IMG_3278_1775995064056.jpeg";
import dimLarge from "@assets/IMG_3277_1775995064056.jpeg";
import dimBubble from "@assets/IMG_3274_1775995064056.jpeg";

const formSchema = z.object({
  kids: z.coerce.number().min(1, "Please enter number of kids"),
  location: z.string().min(2, "Location is required"),
  date: z.date({ required_error: "Date is required" }),
  hours: z.string().min(1, "Please select duration"),
  name: z.string().min(2, "Name is required"),
  email: z.string().email("Invalid email address"),
  phone: z.string().min(10, "Phone number is required"),
  requests: z.string().optional(),
});

export default function Home() {
  const [isSubmitted, setIsSubmitted] = useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      kids: 10,
      location: "",
      hours: "4",
      name: "",
      email: "",
      phone: "",
      requests: "",
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    setIsSubmitted(true);
  }

  const scrollToForm = () => {
    document.getElementById('quote')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-[100dvh] flex flex-col bg-background">
      {/* Hero Section */}
      <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden px-4 py-20 text-center">
        <div className="absolute inset-0 w-full h-full bg-gradient-to-b from-[#89C4D8]/20 to-[#F9C6D5]/15 pointer-events-none" />
        
        {/* Floating background elements */}
        <motion.div 
          animate={{ y: [0, -20, 0], rotate: [0, 5, -5, 0] }} 
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/4 left-[10%] w-32 h-32 bg-primary/10 rounded-full blur-3xl pointer-events-none"
        />
        <motion.div 
          animate={{ y: [0, 30, 0], rotate: [0, -5, 5, 0] }} 
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-1/4 right-[10%] w-48 h-48 bg-secondary/20 rounded-full blur-3xl pointer-events-none"
        />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-10 flex flex-col items-center max-w-4xl mx-auto"
        >
          <div className="mb-8 rounded-3xl p-5 md:p-7 shadow-lg" style={{ backgroundColor: '#89C4D8' }}>
            <img src={logoImg} alt="Bubba Bounce Logo" className="w-48 md:w-64 drop-shadow-sm" />
          </div>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-foreground mb-6 leading-tight">
            Make their special day <span className="text-primary italic">truly magical.</span>
          </h1>
          <p className="text-lg md:text-2xl text-muted-foreground mb-10 max-w-2xl font-sans">
            Premium bouncy castles and stunning clear balloon bubble houses for unforgettable celebrations.
          </p>
          <Button 
            onClick={scrollToForm}
            size="lg" 
            className="text-lg px-8 py-6 rounded-full shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
          >
            Get a Quote
          </Button>
        </motion.div>
      </section>

      {/* About Section */}
      <section className="py-24 px-4 relative z-20 rounded-[3rem] -mt-8 shadow-sm mx-2 md:mx-6" style={{ backgroundColor: '#FDE8EF' }}>
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <Heart className="w-12 h-12 text-primary mx-auto mb-6 opacity-80" />
            <h2 className="text-3xl md:text-5xl font-bold mb-8">We bring the magic to you.</h2>
            <p className="text-xl leading-relaxed text-muted-foreground">
              At Bubba Bounce, we believe every celebration deserves a touch of wonder. 
              Whether it's a first birthday, a gender reveal, or a joyous baby shower, 
              our premium inflatables transform any space into a dreamy playground. 
              We handle everything from delivery to professional setup and takedown, 
              so you can focus on making memories.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="py-24 px-4 bg-background">
        <div className="max-w-6xl mx-auto">
          <motion.h2 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-bold text-center mb-16"
          >
            Moments of Joy
          </motion.h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-6 md:space-y-8"
            >
              <img src={photo1} alt="Bubble house with colorful balloons" className="w-full rounded-3xl shadow-md object-cover aspect-[4/5]" />
              <img src={photo4} alt="Close up of balloons" className="w-full rounded-3xl shadow-md object-cover aspect-[4/3]" />
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-6 md:space-y-8 md:pt-16"
            >
              <img src={photo2} alt="Bubble house inside" className="w-full rounded-3xl shadow-md object-cover aspect-[4/3]" />
              <img src={photo3} alt="Bubble house at dusk" className="w-full rounded-3xl shadow-md object-cover aspect-[4/5]" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section className="py-24 px-4" style={{ backgroundColor: '#DDF3EB' }}>
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-5xl font-bold mb-6">Our Inflatables</h2>
            <p className="text-xl text-muted-foreground">Premium, safe, and picture-perfect.</p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {[
              {
                title: "Bubble Balloon House",
                dims: "13 ft dia, 10 ft tall",
                desc: "The signature clear dome. A magical floating balloon experience.",
                img: dimBubble
              },
              {
                title: "Classic Bouncy Castle",
                dims: "13 x 13 x 12 ft",
                desc: "Large elegant white castle, perfect for all ages and beautiful photos.",
                img: dimLarge
              },
              {
                title: "Mini Castle w/ Slide",
                dims: "9 x 9 x 7 ft",
                desc: "Includes slide and ball pit. Perfect for toddlers and smaller spaces.",
                img: dimSmall
              }
            ].map((product, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white rounded-3xl p-6 hover:bg-white/80 transition-colors shadow-sm"
              >
                <div className="aspect-square rounded-2xl overflow-hidden mb-6 bg-white shadow-sm">
                  <img src={product.img} alt={product.title} className="w-full h-full object-cover" />
                </div>
                <h3 className="text-2xl font-bold mb-2">{product.title}</h3>
                <div className="inline-flex items-center px-3 py-1 rounded-full bg-white text-sm font-medium mb-4 shadow-sm text-primary">
                  {product.dims}
                </div>
                <p className="text-muted-foreground">{product.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Packages Section */}
      <section className="py-24 px-4 bg-background">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-5xl font-bold mb-6">Party Packages</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Contact us for pricing — we'll customize a quote based on your event details.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                name: "Basic",
                color: "bg-[#FDE8EF]",
                textColor: "text-[#C45878]",
                items: ["All Day Coverage", "Balloon House", "Interior Balloons", "Pickup + Drop Off"],
                note: "Delivery & Garland not included"
              },
              {
                name: "Standard",
                color: "bg-[#DDF3EB]",
                textColor: "text-[#3A8060]",
                items: ["All Day Coverage", "Balloon House", "Interior Balloons", "Jumping Castle", "Pickup + Drop Off"],
                note: "Delivery & Garland not included"
              },
              {
                name: "Premium",
                color: "bg-[#FFF4CC]",
                textColor: "text-[#A07820]",
                items: ["All Day Coverage", "Balloon House", "Interior Balloons", "Large Jumpy Castle", "Custom Text on Castle", "No Delivery Fee"],
                note: "Garland not included"
              }
            ].map((pkg, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className={cn("rounded-[2.5rem] p-8 h-full flex flex-col", pkg.color)}
              >
                <h3 className={cn("text-3xl font-bold mb-6", pkg.textColor)}>{pkg.name}</h3>
                <ul className="space-y-4 mb-8 flex-1">
                  {pkg.items.map((item, j) => (
                    <li key={j} className="flex items-start gap-3">
                      <Star className={cn("w-5 h-5 shrink-0 mt-0.5", pkg.textColor)} />
                      <span className="font-medium text-foreground/80">{item}</span>
                    </li>
                  ))}
                </ul>
                <p className="text-sm opacity-70 font-medium">{pkg.note}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 px-4" style={{ backgroundColor: '#FFF4CC' }}>
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: Shield, title: "Safe & Sanitized", desc: "Cleaned thoroughly before every event." },
              { icon: Users, title: "Pro Setup", desc: "We handle delivery, inflation, and takedown." },
              { icon: CloudSun, title: "All Weather", desc: "Perfect for outdoor or covered spaces." },
              { icon: Clock, title: "Weekend Ready", desc: "Available for your weekend celebrations." }
            ].map((feature, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center p-6"
              >
                <div className="w-16 h-16 mx-auto bg-primary/10 rounded-full flex items-center justify-center mb-6 text-primary">
                  <feature.icon className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Quote Form Section */}
      <section id="quote" className="py-24 px-4 bg-background">
        <div className="max-w-3xl mx-auto">
          <div className="bg-white rounded-[3rem] p-8 md:p-12 shadow-xl shadow-primary/5">
            <div className="text-center mb-10">
              <h2 className="text-3xl md:text-5xl font-bold mb-4">Get Your Custom Quote</h2>
              <p className="text-muted-foreground">Fill out the details below and we'll get back to you with pricing.</p>
            </div>

            {isSubmitted ? (
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-16"
              >
                <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6 text-green-500">
                  <CheckCircle2 className="w-10 h-10" />
                </div>
                <h3 className="text-3xl font-bold mb-4">Thank you!</h3>
                <p className="text-xl text-muted-foreground">
                  We've received your inquiry and will be in touch shortly to make the magic happen.
                </p>
                <Button 
                  className="mt-8 rounded-full"
                  onClick={() => setIsSubmitted(false)}
                  variant="outline"
                >
                  Send another inquiry
                </Button>
              </motion.div>
            ) : (
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <FormField
                      control={form.control}
                      name="name"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Name</FormLabel>
                          <FormControl>
                            <Input placeholder="Jane Doe" className="rounded-xl h-12 bg-muted/30 border-transparent focus-visible:bg-white" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="email"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Email</FormLabel>
                          <FormControl>
                            <Input placeholder="jane@example.com" className="rounded-xl h-12 bg-muted/30 border-transparent focus-visible:bg-white" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <FormField
                      control={form.control}
                      name="phone"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Phone</FormLabel>
                          <FormControl>
                            <Input type="tel" placeholder="(555) 123-4567" className="rounded-xl h-12 bg-muted/30 border-transparent focus-visible:bg-white" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="date"
                      render={({ field }) => (
                        <FormItem className="flex flex-col pt-2">
                          <FormLabel>Event Date</FormLabel>
                          <Popover>
                            <PopoverTrigger asChild>
                              <FormControl>
                                <Button
                                  variant={"outline"}
                                  className={cn(
                                    "w-full h-12 rounded-xl pl-3 text-left font-normal bg-muted/30 border-transparent hover:bg-muted/50 focus-visible:bg-white",
                                    !field.value && "text-muted-foreground"
                                  )}
                                >
                                  {field.value ? (
                                    format(field.value, "PPP")
                                  ) : (
                                    <span>Pick a date</span>
                                  )}
                                  <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                                </Button>
                              </FormControl>
                            </PopoverTrigger>
                            <PopoverContent className="w-auto p-0" align="start">
                              <Calendar
                                mode="single"
                                selected={field.value}
                                onSelect={field.onChange}
                                disabled={(date) => date < new Date()}
                                initialFocus
                              />
                            </PopoverContent>
                          </Popover>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <FormField
                      control={form.control}
                      name="location"
                      render={({ field }) => (
                        <FormItem className="md:col-span-2">
                          <FormLabel>Event Location</FormLabel>
                          <FormControl>
                            <div className="relative">
                              <MapPin className="absolute left-3 top-3.5 h-5 w-5 text-muted-foreground" />
                              <Input placeholder="City or Zip Code" className="rounded-xl h-12 pl-10 bg-muted/30 border-transparent focus-visible:bg-white" {...field} />
                            </div>
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="kids"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>No. of Kids</FormLabel>
                          <FormControl>
                            <Input type="number" min="1" className="rounded-xl h-12 bg-muted/30 border-transparent focus-visible:bg-white" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <FormField
                    control={form.control}
                    name="hours"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Hours Required</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger className="rounded-xl h-12 bg-muted/30 border-transparent focus-visible:bg-white">
                              <SelectValue placeholder="Select hours" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="2">2 Hours</SelectItem>
                            <SelectItem value="3">3 Hours</SelectItem>
                            <SelectItem value="4">4 Hours</SelectItem>
                            <SelectItem value="5">5 Hours</SelectItem>
                            <SelectItem value="6">6 Hours</SelectItem>
                            <SelectItem value="full">Full Day</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="requests"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Special Requests</FormLabel>
                        <FormControl>
                          <Textarea 
                            placeholder="Tell us more about your event theme or colors..." 
                            className="rounded-xl min-h-[100px] resize-none bg-muted/30 border-transparent focus-visible:bg-white" 
                            {...field} 
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <Button type="submit" className="w-full h-14 text-lg rounded-xl mt-4" size="lg">
                    Submit Request
                  </Button>
                </form>
              </Form>
            )}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-16 px-4 border-t border-border" style={{ backgroundColor: '#89C4D8' }}>
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex flex-col items-center md:items-start gap-4">
            <img src={logoImg} alt="Bubba Bounce" className="w-32 drop-shadow-sm" />
            <p className="text-white/80 font-serif font-semibold">Making childhood magical.</p>
          </div>
          <div className="flex gap-6 text-white/80 font-medium">
            <a href="#" className="hover:text-white transition-colors">Instagram</a>
            <a href="#" className="hover:text-white transition-colors">Email Us</a>
            <a href="#" className="hover:text-white transition-colors">Call Us</a>
          </div>
          <div className="text-sm text-white/60 text-center md:text-right">
            &copy; {new Date().getFullYear()} Bubba Bounce.<br/>All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}