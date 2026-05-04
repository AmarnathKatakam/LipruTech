import { motion } from "framer-motion";
import AnimatedSection from "@/components/AnimatedSection";
import SEO from "@/components/SEO";
import PageBreadcrumbs from "@/components/PageBreadcrumbs";
import { seoRoutes } from "@/seo/config";

const sections = [
  {
    title: "Information We Collect",
    text: "We may collect contact details, company information, project requirements, and communication records when you reach out through our website or engage our services.",
  },
  {
    title: "How We Use Information",
    text: "The information is used to respond to inquiries, deliver requested services, improve user experience, and maintain business communication with prospective and existing clients.",
  },
  {
    title: "Data Protection",
    text: "We apply reasonable administrative and technical safeguards to protect submitted information and restrict access to authorized personnel involved in service delivery and support.",
  },
  {
    title: "Third-Party Services",
    text: "We may use third-party tools for hosting, analytics, communication, and support. These providers handle data according to their own privacy practices and contractual obligations.",
  },
  {
    title: "Contact",
    text: "For privacy-related questions or requests, please contact LiPru Technologies through the contact details listed on this website.",
  },
];

const PrivacyPage = () => (
  <div className="pt-24">
    <SEO {...seoRoutes.privacy} />
    <section className="section-padding relative overflow-hidden">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-20 w-72 h-72 bg-primary/10 rounded-full filter blur-3xl animate-blob" />
      </div>
      <div className="container-tight mx-auto relative z-10">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="text-center mb-12">
          <PageBreadcrumbs items={seoRoutes.privacy.breadcrumbs || []} />
          <span className="text-primary font-semibold text-sm uppercase tracking-wider">Legal</span>
          <h1 className="font-display text-4xl md:text-5xl font-bold mt-3 mb-6">Privacy Policy</h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            This page outlines how LiPru Technologies handles information shared through our website and business communication channels.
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

export default PrivacyPage;
