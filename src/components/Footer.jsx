import { Link } from "react-router-dom";
import Icon from "./Icon";

const CURRENT_YEAR = new Date().getFullYear();

// Link lists are kept in arrays so the JSX below stays short.
// Each link is [text, where it goes].
const exploreLinks = [
  ["Home", "/"],
  ["Search movies", "/search"],
  ["My favorites", "/favorites"],
];
const resourceLinks = [["TMDB API documentation", "https://developer.themoviedb.org/docs"]]

// Internal links use <Link>, outside links use a normal <a>
function FooterLink({ label, to }) {
  const className = "hover:text-gold";
  if (to.startsWith("http")) {
    return (
      <a
        href={to}
        className={className}
        {...(to.startsWith("http")
          ? { target: "_blank", rel: "noreferrer" }
          : {})}
      >
        {label}
      </a>
    );
  }
  return (
    <Link to={to} className={className}>
      {label}
    </Link>
  );
}

function LinkColumn({ title, links }) {
  return (
    <div className="flex flex-col gap-3 text-xs">
      <h2 className="font-bold">{title}</h2>
      <nav aria-label={`${title} links`} className="flex flex-col gap-2 text-muted">
        {links.map(([label, to]) => (
          <FooterLink key={label} label={label} to={to} />
        ))}
      </nav>
    </div>
  );
}

function Footer() {
  return (
    <footer className="border-t border-line bg-footer">
      <div className="mx-auto flex max-w-7xl flex-col gap-10 px-6 py-14">
        <div className="grid gap-10 md:grid-cols-3">
          {/* Brand */}
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-2.5">
              <div className="flex size-8 items-center justify-center rounded-full border border-gold/30 bg-surface-3 text-lg text-gold">
                <Icon name="motion_photos_on" />
              </div>
              <p className="text-lg font-bold">
                <span className="text-ink">Cine</span>
                <span className="text-gold">Hub</span>
              </p>
            </div>
            <p className="text-xs text-soft">
              Discover trending and popular movies, explore their details, and
              build a personal favorites list.
            </p>
          </div>

          <LinkColumn title="Explore" links={exploreLinks} />
          <LinkColumn title="Resources" links={resourceLinks} />

          {/* TMDB attribution (TMDB requires this when you use their API) */}
          <div className="flex flex-col gap-3">
            <h2 className="text-xs font-bold">Data Attribution</h2>
            <div className="flex flex-col gap-2 rounded-xl border border-line bg-surface p-3">
              <div className="flex items-center gap-2 text-sky">
                <Icon name="database" className="text-xl" />
                <span className="text-xs font-semibold">Movie data by TMDB</span>
              </div>
              <p className="text-[11px] text-[#e0d6c4]">
                This product uses the TMDB API but is not endorsed or certified
                by TMDB. All movie data and posters are intellectual properties
                of their respective rights holders.
              </p>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col justify-between gap-4 border-t border-line pt-8 text-xs text-[#e5dccd] md:flex-row">
          <p>
            © {CURRENT_YEAR} CineHub by Prince Uduma. Movie and image
            rights belong to their respective owners.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
