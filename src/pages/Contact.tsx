import { useState } from "react";
import { motion } from "framer-motion";
import { Send, Mail, Phone, MapPin, ArrowRight, Clock, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import AnimatedSection from "@/components/AnimatedSection";
import { useToast } from "@/hooks/use-toast";
import SEO from "@/components/SEO";
import PageBreadcrumbs from "@/components/PageBreadcrumbs";
import { seoRoutes } from "@/seo/config";
import companyData from "@/data/companyData";

// Frontend can target a separate contact API in production without exposing SMTP secrets.
const CONTACT_API_BASE = import.meta.env.VITE_CONTACT_API_BASE_URL || "";

const ContactPage = () => {
  const { toast } = useToast();
  // Local form state stays intentionally simple because submission is a single-step flow.
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);

  // Client-side validation improves UX before the secure backend processes the request.
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      toast({ title: "Please fill in all required fields", variant: "destructive" });
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      toast({ title: "Please enter a valid email address", variant: "destructive" });
      return;
    }
    // OLD LOGIC (kept for reference)
    // if (!/^[0-9+\-\s()]{7,20}$/.test(form.phone.trim())) {
    if (form.phone.trim() && !/^[0-9+\-\s()]{7,20}$/.test(form.phone.trim())) {
      toast({ title: "Please enter a valid phone number", variant: "destructive" });
      return;
    }

    setSending(true);

    try {
      const response = await fetch(`${CONTACT_API_BASE}/api/contact`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim(),
          phone: form.phone.trim(),
          message: form.message.trim(),
        }),
      });

      const data = await response.json().catch(() => null);

      if (!response.ok || !data?.success) {
        throw new Error(data?.message || "Unable to submit your message right now.");
      }

      setSending(false);
      setSent(true);
      toast({ title: "Message sent!", description: "We'll get back to you within 24 hours." });
      setForm({ name: "", email: "", phone: "", message: "" });
      setTimeout(() => setSent(false), 3000);
    } catch (error) {
      setSending(false);
      toast({
        title: "Message failed",
        description: error instanceof Error ? error.message : "Please try again later.",
        variant: "destructive",
      });
    }
  };

  return (
    <div className="pt-24">
      <SEO {...seoRoutes.contact} />
      {/* Contact Hero And Form Layout */}
      <section className="section-padding relative overflow-hidden">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-20 right-20 w-72 h-72 bg-primary/10 rounded-full filter blur-3xl animate-blob" />
          <div className="absolute bottom-20 left-10 w-64 h-64 bg-accent/10 rounded-full filter blur-3xl animate-blob animation-delay-2000" />
        </div>
        <div className="container-wide mx-auto relative z-10">
          {/* Hero Copy */}
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="text-center mb-16">
            <PageBreadcrumbs items={seoRoutes.contact.breadcrumbs || []} />
            <span className="text-primary font-semibold text-sm uppercase tracking-wider">Contact Us</span>
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold mt-3 mb-6">
              Let's <span className="gradient-text">Connect</span>
            </h1>
            <p className="text-muted-foreground text-lg max-w-xl mx-auto">
              Ready to transform your business? Get in touch and let's discuss your next project.
            </p>
          </motion.div>

          {/* Main Contact Grid */}
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <AnimatedSection>
              {/* Contact Form */}
              <form onSubmit={handleSubmit} className="glass rounded-2xl p-8 space-y-6">
                <h2 className="font-display text-2xl font-bold text-foreground mb-2">Send us a message</h2>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="relative">
                    <label htmlFor="contact-name" className="text-sm font-medium text-foreground mb-2 block">Name *</label>
                    <Input
                      id="contact-name"
                      placeholder="Your name"
                      value={form.name}
                      onChange={(e) => setForm((prev) => ({ ...prev, name: e.target.value }))}
                      className="bg-background/50 transition-shadow focus:shadow-[0_0_20px_hsl(var(--primary)/0.15)]"
                      maxLength={100}
                    />
                  </div>
                  <div className="relative">
                    <label htmlFor="contact-email" className="text-sm font-medium text-foreground mb-2 block">Email *</label>
                    <Input
                      id="contact-email"
                      type="email"
                      placeholder="your@email.com"
                      value={form.email}
                      onChange={(e) => setForm((prev) => ({ ...prev, email: e.target.value }))}
                      className="bg-background/50 transition-shadow focus:shadow-[0_0_20px_hsl(var(--primary)/0.15)]"
                      maxLength={255}
                    />
                  </div>
                </div>
                <div>
                  <label htmlFor="contact-phone" className="text-sm font-medium text-foreground mb-2 block">Phone</label>
                  <Input
                    id="contact-phone"
                    placeholder={companyData.contact.salesPhone}
                    value={form.phone}
                    onChange={(e) => setForm((prev) => ({ ...prev, phone: e.target.value }))}
                    className="bg-background/50 transition-shadow focus:shadow-[0_0_20px_hsl(var(--primary)/0.15)]"
                    maxLength={20}
                  />
                </div>
                <div>
                  <label htmlFor="contact-message" className="text-sm font-medium text-foreground mb-2 block">Message *</label>
                  <Textarea
                    id="contact-message"
                    placeholder="Tell us about your project..."
                    value={form.message}
                    onChange={(e) => setForm((prev) => ({ ...prev, message: e.target.value }))}
                    className="bg-background/50 min-h-[120px] transition-shadow focus:shadow-[0_0_20px_hsl(var(--primary)/0.15)]"
                    maxLength={1000}
                  />
                </div>
                <Button variant="hero" size="lg" className="w-full" disabled={sending} aria-busy={sending}>
                  {sent ? (
                    <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} className="flex items-center gap-2">
                      Message Sent!
                    </motion.span>
                  ) : sending ? (
                    <motion.div animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity, ease: "linear" }}>
                      <Send className="w-5 h-5" />
                    </motion.div>
                  ) : (
                    <>
                      Send Message <ArrowRight className="w-5 h-5" />
                    </>
                  )}
                </Button>
              </form>
            </AnimatedSection>

            {/* Contact Details And Location */}
            <div className="space-y-6">
              <AnimatedSection delay={0.1}>
                {/* Contact Details Card */}
                <section className="glass rounded-2xl p-8" aria-labelledby="contact-details-heading">
                  <h2 id="contact-details-heading" className="font-display text-xl font-bold text-foreground mb-6">Get in touch</h2>
                  <div className="space-y-4">
                    <a href="mailto:support@lipru.com" className="flex items-center gap-4 text-foreground hover:text-primary transition-colors group">
                      {/* OLD LOGIC (kept for reference) */}
                      {/* <a href="mailto:support@lipru.com" className="flex items-center gap-4 text-foreground hover:text-primary transition-colors group"> */}
                      <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                        <Mail className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <div className="text-sm font-medium">Email</div>
                        <div className="text-muted-foreground text-sm">{companyData.contact.email}</div>
                      </div>
                    </a>
                    {/* <a href={`tel:${companyData.contact.salesPhone.replace(/\s+/g, "")}`} className="flex items-center gap-4 text-foreground hover:text-primary transition-colors group">
                      <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                        <Phone className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <div className="text-sm font-medium">Phone</div>
                        <div className="text-muted-foreground text-sm">{companyData.contact.salesPhone}</div>
                      </div>
                    </a> */}
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                        <MapPin className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <div className="text-sm font-medium text-foreground">Office</div>
                        <div className="text-muted-foreground text-sm">
                          {companyData.contact.addressLine1}
                          <br />
                          {companyData.contact.city}, {companyData.contact.region} {companyData.contact.postalCode}, {companyData.contact.country}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                        <Clock className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <div className="text-sm font-medium text-foreground">Business Hours</div>
                        <div className="text-muted-foreground text-sm">{companyData.contact.businessHours}</div>
                      </div>
                    </div>
                  </div>
                </section>
              </AnimatedSection>

              <AnimatedSection delay={0.2}>
                {/* Embedded Office Map */}
                <section className="glass rounded-2xl overflow-hidden" aria-labelledby="map-heading">
                  <h2 id="map-heading" className="sr-only">Office location map</h2>
                  <iframe
                    title="LiPru Technologies - Manjeera Trinity Corporate, KPHB, Hyderabad"
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3805.2088!2d78.3908!3d17.4933!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb91f3a2ebd46f%3A0x3a3b7cc18bce4158!2sManjeera%20Trinity%20Corporate!5e0!3m2!1sen!2sin!4v1700000000000"
                    className="w-full h-64"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                  <div className="p-4 flex items-center justify-between">
                    <span className="text-sm text-muted-foreground font-medium">Manjeera Trinity, KPHB, Hyderabad</span>
                    <a
                      href="https://www.google.com/maps/dir//Manjeera+Trinity+Corporate,+KPHB,+Hyderabad"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1 text-primary text-sm font-medium hover:underline"
                    >
                      Open in Maps <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </section>
              </AnimatedSection>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ContactPage;
