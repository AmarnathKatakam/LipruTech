import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Link, Navigate, useParams } from "react-router-dom";
import AnimatedSection from "@/components/AnimatedSection";
import { Button } from "@/components/ui/button";
import { getServiceBySlug, servicePageIcons } from "@/data/siteContent";
import SEO from "@/components/SEO";
import PageBreadcrumbs from "@/components/PageBreadcrumbs";
import { getServiceSeo } from "@/seo/config";

const ServiceDetailPage = () => {
  const { slug = "" } = useParams();
  const service = getServiceBySlug(slug);
  const seoConfig = getServiceSeo(slug);

  if (!service || !seoConfig) {
    return <Navigate to="/services" replace />;
  }

  const Icon = service.icon;

  return (
    <div className="pt-24">
      <SEO {...seoConfig} />
      <section className="section-padding relative overflow-hidden">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-20 right-20 w-72 h-72 bg-primary/10 rounded-full filter blur-3xl animate-blob" />
          <div className="absolute bottom-20 left-10 w-64 h-64 bg-accent/10 rounded-full filter blur-3xl animate-blob animation-delay-2000" />
        </div>
        <div className="container-wide mx-auto relative z-10">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="max-w-3xl">
            <PageBreadcrumbs items={seoConfig.breadcrumbs || []} />
            <div className="w-14 h-14 rounded-2xl gradient-primary flex items-center justify-center glow-sm mb-6">
              <Icon className="w-7 h-7 text-primary-foreground" />
            </div>
            <span className="text-primary font-semibold text-sm uppercase tracking-wider">Service Detail</span>
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold mt-3 mb-6">{service.title}</h1>
            <p className="text-muted-foreground text-lg leading-relaxed">{service.intro}</p>
          </motion.div>
        </div>
      </section>

      <section className="section-padding pt-0">
        <div className="container-wide mx-auto grid lg:grid-cols-[1.2fr_0.8fr] gap-8 items-start">
          <AnimatedSection>
            <div className="glass rounded-3xl p-8 md:p-10">
              <h2 className="font-display text-2xl md:text-3xl font-bold mb-5">How We Deliver</h2>
              <div className="space-y-4">
                {service.overview.map((item) => (
                  <div key={item} className="flex items-start gap-3 text-muted-foreground">
                    <ArrowRight className="w-4 h-4 text-primary mt-1 shrink-0" />
                    <p className="leading-relaxed">{item}</p>
                  </div>
                ))}
              </div>

              <div className="grid md:grid-cols-2 gap-6 mt-10">
                <article>
                  <h3 className="font-display text-xl font-bold text-foreground mb-4">Key Offerings</h3>
                  <div className="space-y-3">
                    {service.offerings.map((item, index) => {
                      const OfferIcon = servicePageIcons[index % servicePageIcons.length];
                      return (
                        <div key={item} className="flex items-start gap-3 text-sm text-muted-foreground">
                          <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                            <OfferIcon className="w-4 h-4 text-primary" />
                          </div>
                          <span className="pt-2">{item}</span>
                        </div>
                      );
                    })}
                  </div>
                </article>

                <article>
                  <h3 className="font-display text-xl font-bold text-foreground mb-4">Expected Outcomes</h3>
                  <div className="space-y-3">
                    {service.outcomes.map((item) => (
                      <div key={item} className="rounded-2xl bg-muted/40 border border-border/50 px-4 py-3 text-sm text-muted-foreground">
                        {item}
                      </div>
                    ))}
                  </div>
                </article>
              </div>
            </div>
          </AnimatedSection>

          <div className="space-y-6">
            <AnimatedSection delay={0.1}>
              <div className="glass rounded-3xl p-8">
                <h3 className="font-display text-xl font-bold text-foreground mb-4">Best Fit For</h3>
                <div className="flex flex-wrap gap-3">
                  {service.industries.map((industry) => (
                    <span key={industry} className="rounded-full bg-primary/10 px-4 py-2 text-sm text-primary font-medium">
                      {industry}
                    </span>
                  ))}
                </div>
              </div>
            </AnimatedSection>

            <AnimatedSection delay={0.2}>
              <div className="gradient-primary rounded-3xl p-8 text-primary-foreground">
                <h3 className="font-display text-2xl font-bold mb-3">Discuss Your Requirement</h3>
                <p className="text-primary-foreground/80 leading-relaxed mb-6">
                  We can tailor this service to your business goals, current systems, timelines, and delivery model.
                </p>
                <Link to="/contact">
                  <Button variant="glass" className="bg-background/20 text-primary-foreground border-primary-foreground/20 hover:bg-background/30">
                    Talk to Our Team <ArrowRight className="w-4 h-4" />
                  </Button>
                </Link>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ServiceDetailPage;
