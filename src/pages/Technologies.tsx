import { useState } from "react";
import { motion } from "framer-motion";
import AnimatedSection from "@/components/AnimatedSection";
import { technologyCapabilities, technologyFilters, technologyItems } from "@/data/siteContent";
import SEO from "@/components/SEO";
import PageBreadcrumbs from "@/components/PageBreadcrumbs";
import { seoRoutes } from "@/seo/config";

const TechnologiesPage = () => {
  // The filter is purely presentational and helps visitors scan the stack by specialty.
  const [active, setActive] = useState("All");
  const filtered =
    active === "All" ? technologyItems : technologyItems.filter((item) => item.category === active);

  return (
    <div className="pt-24">
      <SEO {...seoRoutes.technologies} />
      {/* Hero */}
      <section className="section-padding relative overflow-hidden">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-20 right-10 w-64 h-64 bg-primary/10 rounded-full filter blur-3xl animate-blob" />
        </div>
        <div className="container-wide mx-auto relative z-10 text-center">
          <PageBreadcrumbs items={seoRoutes.technologies.breadcrumbs || []} />
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <span className="text-primary font-semibold text-sm uppercase tracking-wider">Tech Stack</span>
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold mt-3 mb-6">
              Our <span className="gradient-text">Technologies</span>
            </h1>
            <p className="text-muted-foreground text-lg max-w-xl mx-auto">
              We leverage industry-leading technologies to build scalable, future-proof solutions.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Technology Grid */}
      <section className="section-padding pt-0">
        <div className="container-wide mx-auto">
          {/* Technology Filters */}
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {technologyFilters.map((filter) => (
              <button
                key={filter}
                onClick={() => setActive(filter)}
                aria-pressed={active === filter}
                className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                  active === filter ? "gradient-primary text-primary-foreground glow-sm" : "glass text-muted-foreground hover:text-foreground"
                }`}
              >
                {filter}
              </button>
            ))}
          </div>

          {/* Technology Cards */}
          <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filtered.map((technology, index) => (
              <AnimatedSection key={technology.name} delay={index * 0.05}>
                <motion.article layout whileHover={{ y: -6, scale: 1.03 }} className="glass rounded-2xl p-6 text-center group cursor-pointer h-full">
                  <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${technology.color} mx-auto mb-4 flex items-center justify-center overflow-hidden group-hover:scale-110 transition-transform glow-sm`}>
  {technology.logo ? (
    <img
      src={technology.logo}
      alt={technology.name}
      className="w-10 h-10 object-contain"
    />
  ) : (
    <span className="text-primary-foreground font-display font-bold text-lg">
      {technology.short}
    </span>
  )}
</div>
                  <h3 className="font-display font-bold text-foreground">{technology.name}</h3>
                  <span className="text-xs text-muted-foreground">{technology.category}</span>
                  <p className="text-muted-foreground text-sm leading-relaxed mt-3">{technology.description}</p>
                  <div className="flex flex-wrap justify-center gap-2 mt-4">
                    {technology.useCases.map((useCase) => (
                      <span key={useCase} className="text-[11px] rounded-full bg-muted/50 px-3 py-1 text-muted-foreground">
                        {useCase}
                      </span>
                    ))}
                  </div>
                </motion.article>
              </AnimatedSection>
            ))}
          </motion.div>

          {/* Capability Summary */}
          <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-6 mt-16">
            {technologyCapabilities.map((capability, index) => (
              <AnimatedSection key={capability.title} delay={index * 0.08}>
                <div className="glass rounded-2xl p-6 h-full">
                  <div className="w-12 h-12 rounded-xl gradient-primary flex items-center justify-center mb-4">
                    <capability.icon className="w-6 h-6 text-primary-foreground" />
                  </div>
                  <h3 className="font-display font-bold text-foreground mb-2">{capability.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{capability.text}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default TechnologiesPage;