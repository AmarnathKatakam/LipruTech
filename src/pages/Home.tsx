import { lazy, Suspense } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, Code2, Users, Zap, Shield } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import AnimatedSection from "@/components/AnimatedSection";
import { homeTechTicker, primaryServices, technologyItems } from "@/data/siteContent";
import companyData from "@/data/companyData";
import SEO from "@/components/SEO";
import { seoRoutes } from "@/seo/config";

const HeroBackground = lazy(() => import("@/components/HeroBackground"));

// Homepage spotlight cards intentionally stay concise to keep the hero scannable.
const services = [
  { icon: Zap, title: "ServiceNow Solutions", desc: "Implementation, consulting, integration & support for enterprise-grade ServiceNow platforms.", tag: "Certified Partner", path: "/services/servicenow-solutions" },
  { icon: Code2, title: "Web Development", desc: "Scalable web platforms, portals, dashboards, and custom enterprise applications.", tag: "Technology", path: "/services/web-development" },
  { icon: Users, title: "Business Consulting", desc: "Advisory support for transformation planning, process design, and business improvement.", tag: "Business", path: "/services/business-consulting" },
];

// Floating technology badges reinforce the stack visually around the hero copy.
const heroTechnologies = [
  { ...technologyItems.find((item) => item.name === "ServiceNow")!, position: "top-16 -left-6 sm:top-12 sm:-left-10 md:top-10 md:-left-14 lg:top-12 lg:-left-32", float: [0, -10, 0] },
  { ...technologyItems.find((item) => item.name === "React")!, position: "top-16 -right-6 sm:top-12 sm:-right-10 md:top-10 md:-right-14 lg:top-12 lg:-right-20", float: [0, 12, 0] },
  { ...technologyItems.find((item) => item.name === "TypeScript")!, position: "top-40 -left-2 sm:top-40 sm:left-2 md:top-36 md:-left-6 lg:top-44 lg:-left-10", float: [0, 8, 0] },
  { ...technologyItems.find((item) => item.name === "Python")!, position: "top-40 -right-2 sm:top-40 sm:right-2 md:top-36 md:-right-6 lg:top-44 lg:-right-10", float: [0, -12, 0] },
  { ...technologyItems.find((item) => item.name === "Node.js")!, position: "top-60 -left-4 sm:top-64 sm:-left-8 md:top-60 md:-left-10 lg:top-72 lg:-left-16", float: [0, 10, 0] },
  { ...technologyItems.find((item) => item.name === "AWS")!, position: "top-60 -right-4 sm:top-64 sm:-right-8 md:top-60 md:-right-10 lg:top-72 lg:-right-16", float: [0, -8, 0] },
  { ...technologyItems.find((item) => item.name === "Azure")!, position: "top-[92%] left-[12%] sm:top-[90%] sm:left-[24%] md:top-[88%] md:left-[28%] lg:top-[110%] lg:left-[35%]", float: [0, 9, 0] },
  { ...technologyItems.find((item) => item.name === "Docker")!, position: "top-[92%] right-[12%] sm:top-[90%] sm:right-[24%] md:top-[88%] md:right-[28%] lg:top-[110%] lg:right-[35%]", float: [0, -9, 0] },
  { ...technologyItems.find((item) => item.name === "Kubernetes")!, position: "bottom-8 left-6 sm:bottom-6 sm:left-14 md:bottom-4 md:left-20 lg:bottom-6 lg:left-46", float: [0, 8, 0] },
  { ...technologyItems.find((item) => item.name === "Java")!, position: "bottom-8 right-6 sm:bottom-6 sm:right-14 md:bottom-4 md:right-20 lg:bottom-6 lg:right-36", float: [0, -8, 0] },
];

const HomePage = () => (
  <div className="overflow-hidden">
    <SEO {...seoRoutes.home} />
    {/* Hero */}
    <section className="relative min-h-screen flex items-center justify-center section-padding pt-32">
      {/* Animated Hero Background */}
      <Suspense
        fallback={
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-primary/20 rounded-full filter blur-3xl animate-blob" />
            <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-accent/15 rounded-full filter blur-3xl animate-blob animation-delay-2000" />
          </div>
        }
      >
        <HeroBackground />
      </Suspense>

      {/* Decorative Grid Overlay */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{ backgroundImage: "radial-gradient(circle, hsl(var(--foreground)) 1px, transparent 1px)", backgroundSize: "40px 40px" }}
      />

      <div className="container-wide mx-auto relative z-10">
        {/* Floating Technology Chips */}
        {heroTechnologies.map((technology, index) => (
          <motion.div
            key={technology.name}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1, y: technology.float }}
            transition={{
              opacity: { duration: 0.5, delay: 0.25 + index * 0.05 },
              scale: { duration: 0.5, delay: 0.25 + index * 0.05 },
              y: { duration: 5 + index * 0.2, repeat: Infinity, ease: "easeInOut" },
            }}
            className={`absolute ${technology.position} z-0`}
          >
            <div className="glass rounded-2xl px-3 py-2 sm:px-4 sm:py-3 shadow-lg border border-border/60 bg-background/55 w-fit max-w-[140px] sm:max-w-[170px]">
              <div className="min-w-0">
               <div className="flex items-center gap-2">
  <div className="w-8 h-8 rounded-xl bg-white/10 backdrop-blur-md flex items-center justify-center shadow-md border border-white/10">
    <img
      src={technology.logo}
      alt={technology.name}
      className="w-5 h-5 object-contain"
    />
  </div>

  <div className="font-display text-xs sm:text-sm font-semibold text-foreground truncate">
    {technology.name}
  </div>
</div>
              </div>
            </div>
          </motion.div>
        ))}

        {/* Hero Content */}
        <div className="max-w-4xl mx-auto text-center">
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="font-display text-5xl md:text-6xl lg:text-7xl font-bold leading-tight tracking-tight mb-6 relative z-10"
          >
            Transforming Businesses with{" "}
            <span className="gradient-text relative">
              Smart Technology
              <span className="absolute -inset-x-4 -inset-y-3 bg-primary/10 rounded-2xl filter blur-2xl -z-10" />
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed relative z-10"
          >
            LiPru Technologies delivers ServiceNow solutions, web platforms, AI/ML systems, cloud engineering, and business consulting with the technologies teams already trust.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4 justify-center relative z-10"
          >
            <Link to="/contact">
              <Button variant="hero" size="lg" className="text-base px-8">
                Get Started <ArrowRight className="w-5 h-5" />
              </Button>
            </Link>
            <Link to="/services">
              <Button variant="hero-outline" size="lg" className="text-base px-8">
                Explore Services
              </Button>
            </Link>
          </motion.div>
        </div>
      </div>
    </section>

    {/* Core Services */}
    <section className="section-padding bg-muted/30">
      <div className="container-wide mx-auto">
        <AnimatedSection className="text-center mb-16">
          <span className="text-primary font-semibold text-sm uppercase tracking-wider">What We Do</span>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold mt-3 mb-4">Our Core Services</h2>
          <p className="text-muted-foreground max-w-xl mx-auto">End-to-end technology solutions designed to accelerate your business growth.</p>
        </AnimatedSection>

        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {services.map((service, index) => (
            <AnimatedSection key={service.title} delay={index * 0.15}>
              <motion.div whileHover={{ y: -8, scale: 1.02 }} transition={{ type: "spring", stiffness: 300 }} className="glass rounded-2xl p-8 h-full group cursor-pointer">
                <div className="w-14 h-14 rounded-xl gradient-primary flex items-center justify-center mb-6 group-hover:scale-110 transition-transform glow-sm">
                  <service.icon className="w-7 h-7 text-primary-foreground" />
                </div>
                <span className="text-xs font-semibold text-primary uppercase tracking-wider">{service.tag}</span>
                <h3 className="font-display text-xl font-bold mt-2 mb-3 text-foreground">{service.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{service.desc}</p>
                <Link to={service.path} className="inline-flex items-center gap-1 text-primary text-sm font-medium mt-4 group-hover:gap-2 transition-all">
                  Learn more <ArrowRight className="w-4 h-4" />
                </Link>
              </motion.div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>

    {/* ServiceNow Spotlight */}
    <section className="section-padding relative overflow-hidden">
      <div className="absolute inset-0 gradient-primary opacity-5" />
      <div className="container-wide mx-auto relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <AnimatedSection>
            <span className="text-primary font-semibold text-sm uppercase tracking-wider">Certified ServiceNow Partner</span>
            <h2 className="font-display text-3xl md:text-4xl font-bold mt-3 mb-6">
              Enterprise <span className="gradient-text">ServiceNow</span> Solutions
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-6">
              As certified ServiceNow partners, we deliver comprehensive ITSM, ITOM, and CSM solutions that streamline operations and drive efficiency across your organization.
            </p>
            <div className="grid grid-cols-2 gap-4">
              {primaryServices[0].offerings.slice(0, 4).map((item) => (
                <div key={item} className="flex items-center gap-2 text-sm text-foreground">
                  <Shield className="w-4 h-4 text-primary" /> {item}
                </div>
              ))}
            </div>
            <Link to="/services/servicenow-solutions" className="mt-8 inline-block">
              <Button variant="hero">View ServiceNow Solutions <ArrowRight className="w-4 h-4" /></Button>
            </Link>
          </AnimatedSection>

          <AnimatedSection delay={0.2}>
            <div className="relative">
              <div className="glass rounded-3xl p-8 glow-lg">
                <div className="grid grid-cols-2 gap-4">
                  {[
                    { label: "ITSM", val: "Enterprise" },
                    { label: "ITOM", val: "Operations" },
                    { label: "CSM", val: "Customer" },
                    { label: "HRSD", val: "HR Service" },
                  ].map((item) => (
                    <motion.div key={item.label} whileHover={{ scale: 1.05 }} className="glass rounded-xl p-4 text-center cursor-pointer">
                      <div className="font-display font-bold text-primary text-lg">{item.label}</div>
                      <div className="text-xs text-muted-foreground mt-1">{item.val}</div>
                    </motion.div>
                  ))}
                </div>
              </div>
              <div className="absolute -top-4 -right-4 w-24 h-24 bg-primary/10 rounded-full filter blur-2xl" />
              <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-accent/10 rounded-full filter blur-2xl" />
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>

    {/* Technology Marquee */}
    <section className="py-16 border-y border-border/50 overflow-hidden">
      <div className="flex animate-[slide_30s_linear_infinite]" style={{ width: "max-content" }}>
        {[...homeTechTicker, ...homeTechTicker].map((tech, index) => (
          <div key={index} className="mx-8 flex items-center gap-2 text-muted-foreground/60 font-display font-semibold text-lg whitespace-nowrap">
            <Code2 className="w-5 h-5" /> {tech}
          </div>
        ))}
      </div>
      <style>{`@keyframes slide { from { transform: translateX(0); } to { transform: translateX(-50%); } }`}</style>
    </section>

    {/* Call To Action */}
    <section className="section-padding">
      <div className="container-tight mx-auto">
        <AnimatedSection>
          <div className="gradient-primary rounded-3xl p-12 md:p-16 text-center relative overflow-hidden">
            <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "radial-gradient(circle at 20% 50%, white 1px, transparent 1px)", backgroundSize: "30px 30px" }} />
            <div className="relative z-10">
              <h2 className="font-display text-3xl md:text-4xl font-bold text-primary-foreground mb-4">Ready to Transform Your Business?</h2>
              <p className="text-primary-foreground/80 max-w-xl mx-auto mb-8">
                Let's discuss how LiPru Technologies can accelerate your digital transformation journey.
              </p>
              <Link to="/contact">
                <Button variant="glass" size="lg" className="text-base font-semibold bg-background/20 text-primary-foreground border-primary-foreground/20 hover:bg-background/30">
                  Book a Consultation <ArrowRight className="w-5 h-5" />
                </Button>
              </Link>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>

    {/* FAQ */}
    <section className="section-padding bg-muted/30">
      <div className="container-tight mx-auto">
        <AnimatedSection className="text-center mb-12">
          <span className="text-primary font-semibold text-sm uppercase tracking-wider">FAQs</span>
          <h2 className="font-display text-3xl md:text-4xl font-bold mt-3 mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Quick answers about LiPru Technologies services, delivery approach, and how to start a project conversation.
          </p>
        </AnimatedSection>

        <AnimatedSection delay={0.1}>
          <div className="glass rounded-3xl p-6 md:p-8">
            <Accordion type="single" collapsible className="w-full">
              {companyData.faqs.map((faq, index) => (
                <AccordionItem key={faq.question} value={`faq-${index}`}>
                  <AccordionTrigger className="text-left font-display text-base md:text-lg">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-sm md:text-base text-muted-foreground leading-relaxed">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </AnimatedSection>
      </div>
    </section>
  </div>
);

export default HomePage;