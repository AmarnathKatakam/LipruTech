import { motion } from "framer-motion";
import AnimatedSection from "@/components/AnimatedSection";
import SEO from "@/components/SEO";
import PageBreadcrumbs from "@/components/PageBreadcrumbs";
import { seoRoutes } from "@/seo/config";

const sections = [
  {
    title: "Website Use",
    text: "The content on this website is provided for general business information. Users should not misuse the website, attempt unauthorized access, or interfere with its normal operation.",
  },
  {
    title: "Service Discussions",
    text: "Any project scope, pricing, delivery timelines, and contractual obligations are governed by separate proposals or agreements executed between LiPru Technologies and the client.",
  },
  {
    title: "Intellectual Property",
    text: "Website branding, design elements, and original content belong to LiPru Technologies unless otherwise stated. Reuse or redistribution should be done only with appropriate permission.",
  },
  {
    title: "Limitation of Liability",
    text: "While we strive to keep information accurate and current, LiPru Technologies does not guarantee uninterrupted availability or suitability of website content for every specific use case.",
  },
  {
    title: "Changes",
    text: "We may update website content, service information, and these terms from time to time as the business and offerings evolve.",
  },
];

const TermsPage = () => (
  <div className="pt-24">
    <SEO {...seoRoutes.terms} />
    <section className="section-padding relative overflow-hidden">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 right-20 w-72 h-72 bg-accent/10 rounded-full filter blur-3xl animate-blob" />
      </div>
      <div className="container-tight mx-auto relative z-10">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="text-center mb-12">
          <PageBreadcrumbs items={seoRoutes.terms.breadcrumbs || []} />
          <span className="text-primary font-semibold text-sm uppercase tracking-wider">Legal</span>
          <h1 className="font-display text-4xl md:text-5xl font-bold mt-3 mb-6">Terms & Conditions</h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            These terms describe the general use of the website and the way formal service engagements are handled.
          </p>
        </motion.div>

        <div className="space-y-6">
          {sections.map((section, index) => (
            <AnimatedSection key={section.title} delay={index * 0.08}>
              <article className="glass rounded-3xl p-8">
                <h2 className="font-display text-2xl font-bold text-foreground mb-3">{section.title}</h2>
                <p className="text-muted-foreground leading-relaxed">{section.text}</p>
              </article>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  </div>
);

export default TermsPage;
