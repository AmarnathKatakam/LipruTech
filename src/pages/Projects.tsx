import { useState } from "react";
import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import AnimatedSection from "@/components/AnimatedSection";
import SEO from "@/components/SEO";
import PageBreadcrumbs from "@/components/PageBreadcrumbs";
import { seoRoutes } from "@/seo/config";

const categories = ["All", "ServiceNow", "AI/ML", "Web", "Cloud"];

// Portfolio cards use representative case studies to communicate delivery range.
const projects = [
  { title: "Enterprise ITSM Transformation", cat: "ServiceNow", desc: "Complete ServiceNow ITSM implementation for a Fortune 500 financial services company, reducing incident resolution time by 60%.", impact: "60% faster resolution", gradient: "from-primary to-accent" },
  { title: "AI-Powered Customer Analytics", cat: "AI/ML", desc: "Built a predictive analytics platform using TensorFlow and Python that increased customer retention by 35%.", impact: "35% retention increase", gradient: "from-neon to-accent" },
  { title: "Healthcare Portal Platform", cat: "Web", desc: "Developed a HIPAA-compliant patient portal with React and Node.js serving 100K+ active users.", impact: "100K+ users", gradient: "from-accent to-primary" },
  { title: "Cloud Migration at Scale", cat: "Cloud", desc: "Migrated 200+ workloads from on-premise to AWS, achieving 40% cost reduction and 99.99% uptime.", impact: "40% cost savings", gradient: "from-primary to-neon" },
  { title: "ServiceNow CSM Implementation", cat: "ServiceNow", desc: "Customer Service Management deployment for a telecom giant, improving NPS scores by 25 points.", impact: "25pt NPS increase", gradient: "from-glow to-primary" },
  { title: "Real-time Data Pipeline", cat: "Cloud", desc: "Designed and deployed a real-time data processing pipeline on Azure handling 1M+ events per second.", impact: "1M+ events/sec", gradient: "from-accent to-neon" },
];

const ProjectsPage = () => {
  const [active, setActive] = useState("All");
  const filtered = active === "All" ? projects : projects.filter(p => p.cat === active);

  return (
    <div className="pt-24">
      <SEO {...seoRoutes.projects} />
      {/* Hero */}
      <section className="section-padding relative overflow-hidden">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-20 left-20 w-72 h-72 bg-primary/10 rounded-full filter blur-3xl animate-blob" />
        </div>
        <div className="container-wide mx-auto relative z-10 text-center">
          <PageBreadcrumbs items={seoRoutes.projects.breadcrumbs || []} />
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <span className="text-primary font-semibold text-sm uppercase tracking-wider">Portfolio</span>
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold mt-3 mb-6">
              Our <span className="gradient-text">Projects</span>
            </h1>
            <p className="text-muted-foreground text-lg max-w-xl mx-auto">
              Real results for real businesses. Explore our successful project deliveries.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Portfolio Grid */}
      <section className="section-padding pt-0">
        <div className="container-wide mx-auto">
          {/* Category Filters */}
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {categories.map(c => (
              <button
                key={c}
                onClick={() => setActive(c)}
                aria-pressed={active === c}
                className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                  active === c ? "gradient-primary text-primary-foreground glow-sm" : "glass text-muted-foreground hover:text-foreground"
                }`}
              >
                {c}
              </button>
            ))}
          </div>

          {/* Project Cards */}
          <motion.div layout className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((p, i) => (
              <AnimatedSection key={p.title} delay={i * 0.1}>
                <motion.article
                  layout
                  whileHover={{ y: -6 }}
                  className="glass rounded-2xl overflow-hidden group cursor-pointer h-full flex flex-col"
                >
                  <div className={`h-40 bg-gradient-to-br ${p.gradient} relative overflow-hidden`}>
                    <div className="absolute inset-0 opacity-20" style={{ backgroundImage: "radial-gradient(circle, white 1px, transparent 1px)", backgroundSize: "20px 20px" }} />
                    <div className="absolute bottom-4 left-4">
                      <span className="glass rounded-full px-3 py-1 text-xs font-medium text-foreground">{p.cat}</span>
                    </div>
                  </div>
                  <div className="p-6 flex-1 flex flex-col">
                    <h3 className="font-display font-bold text-foreground text-lg mb-2">{p.title}</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed mb-4 flex-1">{p.desc}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-primary font-semibold text-sm">{p.impact}</span>
                      <ExternalLink className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
                    </div>
                  </div>
                </motion.article>
              </AnimatedSection>
            ))}
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default ProjectsPage;
