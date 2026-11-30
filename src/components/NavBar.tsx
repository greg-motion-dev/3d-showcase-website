import { navLinks, PORTFOLIO_URL, GITHUB_URL } from "@/constants";
import NovaLogo from "./NovaLogo";

const NavBar = () => {
  return (
    <header>
      <nav aria-label="Page sections">
        <a href="#hero" aria-label="Nova — back to top">
          <NovaLogo />
        </a>
        <ul>
          {navLinks.map(({ label, href }) => (
            <li key={label}>
              <a href={href}>{label}</a>
            </li>
          ))}
        </ul>
        <div className="external">
          <a href={PORTFOLIO_URL} target="_blank" rel="noopener noreferrer">
            Portfolio
          </a>
          <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
        </div>
      </nav>
    </header>
  );
};

export default NavBar;
