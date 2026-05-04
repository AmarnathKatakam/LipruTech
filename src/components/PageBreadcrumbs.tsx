import { ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";
import type { BreadcrumbItem } from "@/seo/config";

type PageBreadcrumbsProps = {
  items: BreadcrumbItem[];
};

const PageBreadcrumbs = ({ items }: PageBreadcrumbsProps) => (
  <nav aria-label="Breadcrumb" className="mb-6">
    <ol className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
      {items.map((item, index) => {
        const isCurrent = index === items.length - 1;
        return (
          <li key={item.path} className="flex items-center gap-2">
            {index > 0 ? <ChevronRight className="h-4 w-4" aria-hidden="true" /> : null}
            {isCurrent ? (
              <span aria-current="page" className="font-medium text-foreground">
                {item.name}
              </span>
            ) : (
              <Link to={item.path} className="hover:text-primary transition-colors">
                {item.name}
              </Link>
            )}
          </li>
        );
      })}
    </ol>
  </nav>
);

export default PageBreadcrumbs;
