import { motion } from "framer-motion";
import { Target, Eye, Heart, Award, Users, Lightbulb } from "lucide-react";
import AnimatedSection from "@/components/AnimatedSection";
import SEO from "@/components/SEO";
import PageBreadcrumbs from "@/components/PageBreadcrumbs";
import { seoRoutes } from "@/seo/config";

// Core company values shown as culture pillars on the About page.
const values = [
  { icon: Lightbulb, title: "Innovation", desc: "Pushing boundaries with cutting-edge technology solutions." },
  { icon: Users, title: "Collaboration", desc: "Building strong partnerships with every client we serve." },
  { icon: Award, title: "Excellence", desc: "Delivering nothing short of world-class quality." },
  { icon: Heart, title: "Integrity", desc: "Transparent, honest, and ethical in everything we do." },
];

// Startup-friendly journey timeline focused on the company's 2026 launch year.
const timeline = [
  {
    year: "2026",
    title: "Startup Launch",
    desc: "Launched the startup with a clear mission to build innovative digital solutions and deliver high-quality services to clients.",
  },
  {
    year: "Q1 2026",
    title: "Product & MVP Development",
    desc: "Developed initial products and MVPs focused on real-world business problems and scalable architecture.",
  },
  {
    year: "Q2 2026",
    title: "First Clients Acquired",
    desc: "Successfully onboarded early clients and delivered initial projects, building trust and a strong early portfolio.",
  },
  {
    year: "Q2 2026",
    title: "Core Team Expansion",
    desc: "Expanded the team with skilled developers, designers, and domain experts to accelerate delivery and growth.",
  },
  {
    year: "Q3 2026",
    title: "Technology Stack Strengthening",
    desc: "Adopted modern technologies like React, cloud platforms, and AI-based tools to improve quality and performance.",
  },
  {
    year: "Q3 2026",
    title: "Brand Identity & Online Presence",
    desc: "Launched the official website, improved SEO, and established a stronger presence across digital platforms.",
  },
  {
    year: "Q4 2026",
    title: "Scaling & Process Optimization",
    desc: "Implemented structured workflows, DevOps practices, and scalable systems for efficient project delivery.",
  },
  {
    year: "Q4 2026",
    title: "Vision for Growth",
    desc: "Set the roadmap for expansion into new markets, advanced technologies, and long-term strategic partnerships.",
  },
];

// Leadership snapshot keeps the About page focused on primary decision-makers.
const team = [
  { name: "Aarav Reddy", role: "Founder & CEO", gradient: "from-primary to-accent" },
  { name: "Saanvi Mehta", role: "Chief Technology Officer", gradient: "from-accent to-neon" },
  { name: "Rohan Verma", role: "Chief Operating Officer", gradient: "from-glow to-primary" },
  { name: "Ishita Rao", role: "Head of Product & Delivery", gradient: "from-neon to-accent" },
];

const AboutPage = () => (
  <div className="pt-24">
    <SEO {...seoRoutes.about} />
    {/* Hero */}
    <section className="section-padding relative overflow-hidden">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 right-20 w-64 h-64 bg-primary/10 rounded-full filter blur-3xl animate-blob" />
        <div className="absolute bottom-20 left-20 w-80 h-80 bg-accent/10 rounded-full filter blur-3xl animate-blob animation-delay-2000" />
      </div>
      <div className="container-wide mx-auto relative z-10 text-center">
        <PageBreadcrumbs items={seoRoutes.about.breadcrumbs || []} />
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
          <span className="text-primary font-semibold text-sm uppercase tracking-wider">About Us</span>
          <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold mt-3 mb-6">
            Building the <span className="gradient-text">Future of Technology</span>
          </h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto leading-relaxed">
            LiPru Technologies is a global technology solutions company specializing in ServiceNow, IT services, and strategic business consulting.
          </p>
        </motion.div>
      </div>
    </section>

    {/* Mission / Vision */}
    <section className="section-padding bg-muted/30">
      <div className="container-wide mx-auto grid md:grid-cols-2 gap-8">
        <AnimatedSection>
          <div className="glass rounded-2xl p-8 h-full">
            <div className="w-12 h-12 rounded-xl gradient-primary flex items-center justify-center mb-4">
              <Target className="w-6 h-6 text-primary-foreground" />
            </div>
            <h3 className="font-display text-2xl font-bold text-foreground mb-3">Our Mission</h3>
            <p className="text-muted-foreground leading-relaxed">
              To empower organizations worldwide with innovative technology solutions that drive efficiency, growth, and competitive advantage in the digital era.
            </p>
          </div>
        </AnimatedSection>
        <AnimatedSection delay={0.15}>
          <div className="glass rounded-2xl p-8 h-full">
            <div className="w-12 h-12 rounded-xl gradient-primary flex items-center justify-center mb-4">
              <Eye className="w-6 h-6 text-primary-foreground" />
            </div>
            <h3 className="font-display text-2xl font-bold text-foreground mb-3">Our Vision</h3>
            <p className="text-muted-foreground leading-relaxed">
              To be the most trusted global technology partner, recognized for delivering transformative solutions that shape the future of enterprise operations.
            </p>
          </div>
        </AnimatedSection>
      </div>
    </section>

    {/* Values */}
    <section className="section-padding">
      <div className="container-wide mx-auto">
        <AnimatedSection className="text-center mb-16">
          <span className="text-primary font-semibold text-sm uppercase tracking-wider">Our Values</span>
          <h2 className="font-display text-3xl md:text-4xl font-bold mt-3">What Drives Us</h2>
        </AnimatedSection>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map((v, i) => (
            <AnimatedSection key={v.title} delay={i * 0.1}>
              <motion.article whileHover={{ y: -6 }} className="glass rounded-2xl p-6 text-center h-full">
                <div className="w-12 h-12 rounded-xl gradient-primary flex items-center justify-center mx-auto mb-4">
                  <v.icon className="w-6 h-6 text-primary-foreground" />
                </div>
                <h4 className="font-display font-bold text-foreground mb-2">{v.title}</h4>
                <p className="text-muted-foreground text-sm">{v.desc}</p>
              </motion.article>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>

    {/* Timeline */}
    <section className="section-padding bg-muted/30">
      <div className="container-tight mx-auto">
        <AnimatedSection className="text-center mb-16">
          <span className="text-primary font-semibold text-sm uppercase tracking-wider">Our Journey</span>
          <h2 className="font-display text-3xl md:text-4xl font-bold mt-3">Growth Timeline</h2>
        </AnimatedSection>
        <div className="relative">
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-border md:-translate-x-0.5" />
          {timeline.map((item, i) => (
            <AnimatedSection key={item.year} delay={i * 0.1}>
              <div className={`relative flex items-center mb-8 ${i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"}`}>
                <div className={`hidden md:block w-1/2 ${i % 2 === 0 ? "pr-12 text-right" : "pl-12"}`}>
                  <div className="glass rounded-xl p-6 inline-block">
                    <div className="font-display font-bold text-primary text-sm">{item.year}</div>
                    <h4 className="font-display font-bold text-foreground mt-1">{item.title}</h4>
                    <p className="text-muted-foreground text-sm mt-1">{item.desc}</p>
                  </div>
                </div>
                <div className="absolute left-4 md:left-1/2 w-3 h-3 rounded-full gradient-primary -translate-x-1.5 glow-sm z-10" />
                <div className="md:hidden ml-10">
                  <div className="glass rounded-xl p-4">
                    <div className="font-display font-bold text-primary text-sm">{item.year}</div>
                    <h4 className="font-display font-bold text-foreground mt-1 text-sm">{item.title}</h4>
                    <p className="text-muted-foreground text-xs mt-1">{item.desc}</p>
                  </div>
                </div>
                <div className="hidden md:block w-1/2" />
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>

    {/* Team */}
    {/* <section className="section-padding">
      <div className="container-wide mx-auto">
        <AnimatedSection className="text-center mb-16">
          <span className="text-primary font-semibold text-sm uppercase tracking-wider">Leadership</span>
          <h2 className="font-display text-3xl md:text-4xl font-bold mt-3">Meet Our Team</h2>
        </AnimatedSection>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {team.map((t, i) => (
            <AnimatedSection key={t.name} delay={i * 0.1}>
              <motion.article whileHover={{ y: -6, scale: 1.02 }} className="glass rounded-2xl p-6 text-center group">
                <div className={`w-20 h-20 rounded-full bg-gradient-to-br ${t.gradient} mx-auto mb-4 flex items-center justify-center text-primary-foreground font-display font-bold text-xl group-hover:scale-110 transition-transform`}>
                  {t.name.split(" ").map(n => n[0]).join("")}
                </div>
                <h4 className="font-display font-bold text-foreground">{t.name}</h4>
                <p className="text-muted-foreground text-sm">{t.role}</p>
              </motion.article>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section> */}
  </div>
);

export default AboutPage;
