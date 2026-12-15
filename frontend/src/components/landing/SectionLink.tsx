import { Link } from 'react-router-dom';
import { useLocation } from 'react-router-dom';

/**
 * Landing sections only exist on "/". Everywhere else (e.g. on /pricing, which
 * reuses the landing nav and footer) an in-page "#section" link would point at
 * an id that is not on the page, so those links are rewritten to "/#section"
 * and resolved by the landing page's hash scroll.
 */
export function useSectionHref() {
  const { pathname } = useLocation();
  const onLanding = pathname === '/';
  return (id: string) => (onLanding ? `#${id}` : `/#${id}`);
}

type SectionLinkProps = {
  /** Target section id without the leading "#". */
  id: string;
  className?: string;
  children: React.ReactNode;
  onClick?: () => void;
};

/**
 * In-page anchor on the landing page, client-side route back to the section
 * from any other route. Never renders a link to an id the page does not have.
 */
export function SectionLink({ id, className, children, onClick }: SectionLinkProps) {
  const href = useSectionHref()(id);

  if (href.startsWith('#')) {
    return (
      <a href={href} className={className} onClick={onClick}>
        {children}
      </a>
    );
  }

  return (
    <Link to={href} className={className} onClick={onClick}>
      {children}
    </Link>
  );
}
