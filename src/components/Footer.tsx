import { Link } from "react-router-dom";
import { Mail, MapPin, Clock } from "lucide-react";
import { footerLegalLinks, footerServiceLinks } from "@/data/siteContent";
import companyData from "@/data/companyData";

const Footer = () => (
  <footer className="bg-card border-t border-border" aria-label="Site footer">
    <div className="container-wide mx-auto px-4 md:px-8 py-14 md:py-16">
      {/* Footer Content Columns */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 md:gap-12">
        <section aria-labelledby="footer-brand">
          <Link to="/" className="flex items-center gap-2 mb-4" aria-label="LiPru Technologies home">
            <img
              src="/logo-mark-Light.png"
              alt="LiPru Technologies"
              className="h-9 w-auto object-contain dark:hidden"
              loading="lazy"
              decoding="async"
            />
            <img
              src="/logo-mark-Dark.png"
              alt="LiPru Technologies"
              className="hidden h-9 w-auto object-contain dark:block"
              loading="lazy"
              decoding="async"
            />
            <img
              src="/LiPru-logo-Text-Light.png"
              alt="LiPru Technologies"
              className="h-6 w-auto object-contain dark:hidden"
              loading="lazy"
              decoding="async"
            />
            <img
              src="/LiPru-logo-Text-Dark.png"
              alt="LiPru Technologies"
              className="hidden h-6 w-auto object-contain dark:block"
              loading="lazy"
              decoding="async"
            />
            <span className="navbar-brand-text text-foreground ml-1">Technologies</span>
          </Link>
          <h2 id="footer-brand" className="sr-only">LiPru Technologies</h2>
          <p className="text-muted-foreground text-sm leading-relaxed">
            {companyData.tagline} Your trusted partner for scalable IT, business, and next-generation digital services.
          </p>
        </section>

        <nav aria-labelledby="footer-quick-links">
          <h2 id="footer-quick-links" className="font-display font-semibold text-foreground mb-4">Quick Links</h2>
          <div className="flex flex-col gap-2">
            {["About", "Services", "Technologies", "Contact"].map((item) => (
              <Link
                key={item}
                to={`/${item.toLowerCase()}`}
                className="text-sm text-muted-foreground hover:text-primary transition-colors"
              >
                {item}
              </Link>
            ))}
          </div>
        </nav>

        <nav aria-labelledby="footer-services">
          <h2 id="footer-services" className="font-display font-semibold text-foreground mb-4">Services</h2>
          <div className="flex flex-col gap-2">
            {footerServiceLinks.map((item) => (
              <Link key={item.label} to={item.path} className="text-sm text-muted-foreground hover:text-primary transition-colors">
                {item.label}
              </Link>
            ))}
          </div>
        </nav>

        <section aria-labelledby="footer-contact">
          <h2 id="footer-contact" className="font-display font-semibold text-foreground mb-4">Contact</h2>
          <div className="flex flex-col gap-3">
            {/* OLD LOGIC (kept for reference) */}
            {/* <a href="mailto:support@lipru.com" className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors"> */}
            <a href={`mailto:${companyData.contact.email}`} className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors">
              <Mail className="w-4 h-4 shrink-0" /> {companyData.contact.email}
            </a>
            {/* <a href={`tel:${companyData.contact.salesPhone.replace(/\s+/g, "")}`} className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors">
              <Phone className="w-4 h-4 shrink-0" /> {companyData.contact.salesPhone}
            </a> */}
            <span className="flex items-start gap-2 text-sm text-muted-foreground">
              <MapPin className="w-4 h-4 shrink-0 mt-0.5" /> {companyData.contact.addressLine1}, {companyData.contact.city} {companyData.contact.postalCode}
            </span>
            <span className="flex items-center gap-2 text-sm text-muted-foreground">
              <Clock className="w-4 h-4 shrink-0" /> {companyData.contact.businessHours}
            </span>
          </div>
        </section>
      </div>

      {/* Footer Bottom Bar */}
      <div className="mt-10 border-t border-border pt-6 flex flex-col md:flex-row items-center justify-between gap-4 lg:pr-28">
        <p className="text-sm text-muted-foreground">(c) {new Date().getFullYear()} LiPru Technologies. All rights reserved.</p>
        <nav aria-label="Legal links" className="flex items-center gap-4 sm:gap-6">
          {footerLegalLinks.map((item) => (
            <Link key={item.label} to={item.path} className="text-sm sm:text-[15px] text-muted-foreground hover:text-foreground transition-colors">
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </div>
  </footer>
);

export default Footer;
