import { ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { buildLocalizedPath, type Locale, type PageSlug } from '../config/site';
import type { Dictionary } from '../i18n';

interface BreadcrumbsProps {
  locale: Locale;
  page: PageSlug;
  dict: Dictionary;
}

export function Breadcrumbs({ locale, page, dict }: BreadcrumbsProps) {
  if (page === 'home') {
    return null;
  }

  return (
    <nav aria-label="Breadcrumb" className="mb-8">
      <ol className="flex items-center gap-2 text-xs text-[#8B93AB]">
        <li>
          <Link
            to={buildLocalizedPath(locale, 'home')}
            className="hover:text-[#F8FAFC] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6] rounded"
          >
            {dict.seo.home.breadcrumbLabel}
          </Link>
        </li>
        <li aria-hidden="true" className="text-[#8B93AB]/60">
          <ChevronRight className="w-3.5 h-3.5" />
        </li>
        <li aria-current="page" className="text-[#F8FAFC] font-medium">
          {dict.seo[page].breadcrumbLabel}
        </li>
      </ol>
    </nav>
  );
}
