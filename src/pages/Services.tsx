import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, ArrowRight } from "lucide-react";
import AnimatedSection from "@/components/AnimatedSection";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { serviceCategories } from "@/data/siteContent";
import SEO from "@/components/SEO";
import PageBreadcrumbs from "@/components/PageBreadcrumbs";
import { seoRoutes } from "@/seo/config";

const ServicesPage = () => {
  // Expanded state tracks which service cards are currently open in the accordion grid.
  const [expanded, setExpanded] = useState<Record<string, boolean>>({});

  const toggle = (key: string) => setExpanded((prev) => ({ ...prev, [key]: !prev[key] }));

  return (
    <div className="pt-24">
      <SEO {...seoRoutes.services} />
      {/* Hero */}
      <section className="section-padding relative overflow-hidden">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-20 left-20 w-64 h-64 bg-primary/10 rounded-full filter blur-3xl animate-blob" />
          <div className="absolute bottom-10 right-20 w-80 h-80 bg-accent/10 rounded-full filter blur-3xl animate-blob animation-delay-2000" />
        </div>
        <div className="container-wide mx-auto relative z-10 text-center">
          <PageBreadcrumbs items={seoRoutes.services.breadcrumbs || []} />
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <span className="text-primary font-semibold text-sm uppercase tracking-wider">Our Services</span>
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold mt-3 mb-6">
              Solutions That <span className="gradient-text">Drive Results</span>
            </h1>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              From ServiceNow implementations to AI-powered solutions, we deliver technology that transforms.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Service Category Sections */}
      {serviceCategories.map((category, categoryIndex) => (
        <section key={category.id} className={`section-padding ${categoryIndex % 2 === 1 ? "bg-muted/30" : ""}`}>
          <div className="container-wide mx-auto">
            <AnimatedSection className="mb-12">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 rounded-xl gradient-primary flex items-center justify-center glow-sm">
                  <category.icon className="w-6 h-6 text-primary-foreground" />
                </div>
                <div>
                  <span className="text-xs font-semibold text-primary uppercase tracking-wider">{category.tag}</span>
                  <h2 className="font-display text-2xl md:text-3xl font-bold text-foreground">{category.label}</h2>
                </div>
              </div>
              <p className="text-muted-foreground max-w-xl">{category.desc}</p>
            </AnimatedSection>

            {/* Service Cards */}
            <div className="grid md:grid-cols-2 gap-6">
              {category.services.map((service, serviceIndex) => {
                const key = `${category.id}-${serviceIndex}`;
                const isOpen = expanded[key];

                return (
                  <AnimatedSection key={service.title} delay={serviceIndex * 0.1}>
                    <motion.article
                      whileHover={{ y: -4 }}
                      className="glass rounded-2xl p-6 cursor-pointer group"
                      onClick={() => toggle(key)}
                      onKeyDown={(event) => {
                        if (event.key === "Enter" || event.key === " ") {
                          event.preventDefault();
                          toggle(key);
                        }
                      }}
                      role="button"
                      tabIndex={0}
                      aria-expanded={isOpen}
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex items-start gap-4">
                          <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0 group-hover:bg-primary/20 transition-colors">
                            <service.icon className="w-5 h-5 text-primary" />
                          </div>
                          <div>
                            <h3 className="font-display font-bold text-foreground">{service.title}</h3>
                            <AnimatePresence initial={false}>
                              {isOpen ? (
                                <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }}>
                                  <p className="text-muted-foreground text-sm leading-relaxed mt-2">{service.desc}</p>
                                  <Link to={service.path} className="inline-flex items-center gap-1 text-primary text-sm font-medium mt-3">
                                    Open service page <ArrowRight className="w-4 h-4" />
                                  </Link>
                                </motion.div>
                              ) : (
                                <p className="text-muted-foreground text-sm mt-1 line-clamp-1">{service.desc}</p>
                              )}
                            </AnimatePresence>
                          </div>
                        </div>
                        <motion.div animate={{ rotate: isOpen ? 180 : 0 }} className="flex-shrink-0 mt-1">
                          <ChevronDown className="w-5 h-5 text-muted-foreground" />
                        </motion.div>
                      </div>
                    </motion.article>
                  </AnimatedSection>
                );
              })}
            </div>
          </div>
        </section>
      ))}

      {/* Bottom Call To Action */}
      <section className="section-padding">
        <div className="container-tight mx-auto text-center">
          <AnimatedSection>
            <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">Need a Custom Solution?</h2>
            <p className="text-muted-foreground max-w-lg mx-auto mb-8">
              Every business is unique. Let's discuss your specific requirements.
            </p>
            <Link to="/contact">
              <Button variant="hero" size="lg">
                Get a Free Consultation <ArrowRight className="w-5 h-5" />
              </Button>
            </Link>
          </AnimatedSection>
        </div>
      </section>
    </div>
  );
};

export default ServicesPage;
