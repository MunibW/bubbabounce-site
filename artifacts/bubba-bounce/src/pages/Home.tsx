import React, { useState, useRef, useCallback } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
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

const BALLOON_DATA = [
  { id: 0,  color: '#FFB8D0', size: 62, bx: 7,  by: 20, fd: 6.2, delay: 0.0, sd: 7.8, depth: 1.2 },
  { id: 1,  color: '#B8EDD8', size: 46, bx: 17, by: 60, fd: 8.1, delay: 0.6, sd: 9.2, depth: 0.8 },
  { id: 2,  color: '#FFE8A0', size: 68, bx: 78, by: 13, fd: 7.4, delay: 1.1, sd: 8.5, depth: 1.5 },
  { id: 3,  color: '#A8D8EA', size: 52, bx: 89, by: 54, fd: 5.8, delay: 0.3, sd: 7.2, depth: 1.0 },
  { id: 4,  color: '#D8B8F0', size: 40, bx: 11, by: 80, fd: 9.3, delay: 0.9, sd: 10.1,depth: 0.6 },
  { id: 5,  color: '#FFB8C8', size: 56, bx: 62, by: 80, fd: 7.1, delay: 0.2, sd: 8.3, depth: 1.3 },
  { id: 6,  color: '#A0E8C8', size: 34, bx: 45, by: 7,  fd: 8.6, delay: 1.4, sd: 9.7, depth: 0.7 },
  { id: 7,  color: '#FFCCA0', size: 50, bx: 93, by: 30, fd: 6.3, delay: 0.7, sd: 7.4, depth: 1.1 },
  { id: 8,  color: '#B8D8F8', size: 44, bx: 32, by: 44, fd: 9.8, delay: 1.0, sd: 10.8,depth: 0.9 },
  { id: 9,  color: '#FFC0D8', size: 64, bx: 2,  by: 50, fd: 7.6, delay: 0.4, sd: 8.8, depth: 1.4 },
  { id: 10, color: '#C8F0D8', size: 36, bx: 55, by: 34, fd: 8.9, delay: 1.6, sd: 9.3, depth: 0.7 },
  { id: 11, color: '#FFE0A8', size: 54, bx: 72, by: 67, fd: 6.7, delay: 0.8, sd: 7.9, depth: 1.2 },
  { id: 12, color: '#E0C8F8', size: 46, bx: 25, by: 13, fd: 7.9, delay: 1.3, sd: 8.6, depth: 0.9 },
  { id: 13, color: '#FFD0B8', size: 58, bx: 50, by: 90, fd: 6.4, delay: 0.5, sd: 7.6, depth: 1.3 },
  { id: 14, color: '#B8E8D8', size: 38, bx: 38, by: 62, fd: 8.3, delay: 1.2, sd: 9.0, depth: 0.8 },
  { id: 15, color: '#FFB8E8', size: 43, bx: 67, by: 40, fd: 7.0, delay: 0.15,sd: 8.1, depth: 1.0 },
  { id: 16, color: '#C0E8FF', size: 57, bx: 82, by: 82, fd: 5.5, delay: 0.95,sd: 6.8, depth: 1.6 },
  { id: 17, color: '#F0D8F8', size: 32, bx: 20, by: 32, fd: 10.2,delay: 1.7, sd: 11.0,depth: 0.5 },
];

function FloatingBalloon({
  color, size, bx, by, fd, delay, sd, depth, layerX, layerY,
}: {
  color: string; size: number; bx: number; by: number;
  fd: number; delay: number; sd: number; depth: number;
  layerX: ReturnType<typeof useSpring>; layerY: ReturnType<typeof useSpring>;
}) {
  const floatAmt = size * 0.45;
  const swayAmt  = size * 0.32;
  const px = useTransform(layerX, v => v * depth * -1);
  const py = useTransform(layerY, v => v * depth * -1);

  return (
    <motion.div
      className="absolute pointer-events-none"
      style={{ left: `${bx}%`, top: `${by}%`, x: px, y: py }}
    >
      <motion.div
        animate={{
          y:      [0, -floatAmt, floatAmt * 0.3, -floatAmt * 0.5, 0],
          x:      [0, swayAmt * 0.6, -swayAmt * 0.4, swayAmt * 0.8, 0],
          rotate: [0, 4, -2, 5, 0],
        }}
        transition={{ duration: fd, delay, repeat: Infinity, ease: 'easeInOut' }}
      >
        <div
          style={{
            width: size,
            height: size * 1.18,
            backgroundColor: color,
            borderRadius: '50% 50% 50% 50% / 58% 58% 42% 42%',
            opacity: 0.80,
            boxShadow: [
              `inset ${size*0.14}px ${size*0.08}px ${size*0.18}px rgba(255,255,255,0.65)`,
              `inset -${size*0.08}px -${size*0.06}px ${size*0.14}px rgba(0,0,0,0.06)`,
              `0 ${size*0.05}px ${size*0.2}px rgba(0,0,0,0.07)`,
            ].join(', '),
          }}
        />
        <div style={{ width: 8, height: 8, backgroundColor: color, borderRadius: '50%', margin: '0 auto', opacity: 0.7 }} />
        <motion.div
          animate={{ scaleX: [1, 1.04, 0.97, 1.03, 1] }}
          transition={{ duration: sd, delay, repeat: Infinity, ease: 'easeInOut' }}
          style={{
            width: 1.5, height: size * 0.65,
            background: `linear-gradient(to bottom, ${color}90, ${color}40)`,
            margin: '0 auto', borderRadius: 1, transformOrigin: 'top',
          }}
        />
      </motion.div>
    </motion.div>
  );
}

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
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const heroRef   = useRef<HTMLElement>(null);
  const rawMouseX = useMotionValue(0);
  const rawMouseY = useMotionValue(0);
  const layerX    = useSpring(rawMouseX, { stiffness: 35, damping: 22 });
  const layerY    = useSpring(rawMouseY, { stiffness: 35, damping: 22 });

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLElement>) => {
    if (!heroRef.current) return;
    const rect = heroRef.current.getBoundingClientRect();
    rawMouseX.set((e.clientX - rect.left - rect.width  / 2) * 0.06);
    rawMouseY.set((e.clientY - rect.top  - rect.height / 2) * 0.04);
  }, [rawMouseX, rawMouseY]);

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

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsSubmitting(true);
    setSubmitError(null);
    try {
      const res = await fetch('/api/inquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...values,
          date: values.date.toISOString(),
        }),
      });
      if (!res.ok) throw new Error('Server error');
      setIsSubmitted(true);
    } catch {
      setSubmitError('Something went wrong. Please try again or email us directly at bubbabounceinflatables@gmail.com');
    } finally {
      setIsSubmitting(false);
    }
  }

  const scrollToForm = () => {
    document.getElementById('quote')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-[100dvh] flex flex-col bg-background">
      {/* Hero Section */}
      <section
        ref={heroRef}
        onMouseMove={handleMouseMove}
        className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden px-4 py-20 text-center"
      >
        <div className="absolute inset-0 w-full h-full bg-gradient-to-b from-[#89C4D8]/20 to-[#F9C6D5]/15 pointer-events-none" />

        {/* Floating balloon layer */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {BALLOON_DATA.map(b => (
            <FloatingBalloon key={b.id} {...b} layerX={layerX} layerY={layerY} />
          ))}
        </div>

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
                included: [
                  "3 Hour Coverage",
                  "Balloon House",
                  "Interior Balloons",
                  "Pickup + Drop Off",
                ],
                excluded: [
                  "Delivery & Balloon Garland not included",
                  "No Attendant",
                ],
              },
              {
                name: "Standard",
                color: "bg-[#DDF3EB]",
                textColor: "text-[#3A8060]",
                included: [
                  "4 Hour Coverage",
                  "Balloon House",
                  "Interior Balloons",
                  "Jumping Castle",
                  "Attendant Included",
                  "Pickup + Drop Off",
                ],
                excluded: [
                  "Delivery & Balloon Garland not included",
                ],
              },
              {
                name: "Premium",
                color: "bg-[#FFF4CC]",
                textColor: "text-[#A07820]",
                included: [
                  "5 Hour Coverage",
                  "Balloon House",
                  "Large Jumpy Castle",
                  "Interior Balloons",
                  "Text of your choice on bouncy castle",
                  "Attendant Included",
                  "Delivery Fee Included",
                  "Balloon Garland Included",
                ],
                excluded: [],
              },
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
                <ul className="space-y-3 mb-4 flex-1">
                  {pkg.included.map((item, j) => (
                    <li key={j} className="flex items-start gap-3">
                      <Star className={cn("w-4 h-4 shrink-0 mt-0.5", pkg.textColor)} />
                      <span className="font-medium text-foreground/80 text-sm">{item}</span>
                    </li>
                  ))}
                </ul>
                {pkg.excluded.length > 0 && (
                  <ul className="space-y-2 mt-2 border-t border-black/10 pt-4">
                    {pkg.excluded.map((item, j) => (
                      <li key={j} className="flex items-start gap-3">
                        <span className="text-foreground/40 font-bold text-sm shrink-0 mt-0.5">✕</span>
                        <span className="text-sm text-foreground/50 font-medium">{item}</span>
                      </li>
                    ))}
                  </ul>
                )}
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
                <div className="w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6" style={{ backgroundColor: '#D4F4E2' }}>
                  <CheckCircle2 className="w-12 h-12" style={{ color: '#2e7d52' }} />
                </div>
                <h3 className="text-3xl font-bold mb-3">Request sent!</h3>
                <p className="text-xl text-muted-foreground mb-2">
                  Thanks for reaching out — we've received your inquiry.
                </p>
                <p className="text-lg font-semibold" style={{ color: '#89C4D8' }}>
                  You'll hear back from us within 24 hours. 🎉
                </p>
                <Button 
                  className="mt-8 rounded-full"
                  onClick={() => { setIsSubmitted(false); setSubmitError(null); }}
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

                  {submitError && (
                    <p className="text-sm text-red-500 text-center mt-2">{submitError}</p>
                  )}

                  <Button
                    type="submit"
                    className="w-full h-14 text-lg rounded-xl mt-4"
                    size="lg"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? 'Sending…' : 'Submit Request'}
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
          <div className="text-sm text-white/60 text-center md:text-right">
            &copy; {new Date().getFullYear()} Bubba Bounce.<br/>All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}