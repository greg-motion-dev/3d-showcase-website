import React from "react";
import { footerLinks, PORTFOLIO_URL } from "@/constants";
import NovaLogo from "./NovaLogo";

const Footer: React.FC = () => {
  return (
    <footer>
      <div className="info">
        <p>
          Portfolio demo by{" "}
          <a href={PORTFOLIO_URL} target="_blank" rel="noopener noreferrer">
            Greg T.
          </a>{" "}
          Fictional product — not affiliated with or endorsed by Apple Inc.
        </p>
        <NovaLogo />
      </div>
      <hr />

      <div className="links">
        <p>
          © 2026 Greg T. “Nova” is a fictional brand.
          Laptop 3D model by{" "}
          <a
            href="https://sketchfab.com/jackbaeten"
            target="_blank"
            rel="noopener noreferrer"
          >
            jackbaeten
          </a>{" "}
          (
          <a
            href="https://creativecommons.org/licenses/by/4.0/"
            target="_blank"
            rel="noopener noreferrer"
          >
            CC BY 4.0
          </a>
          ), modified.
        </p>
        <ul>
          {footerLinks.map(({ label, link }) => (
            <li key={label}>
              <a href={link} target="_blank" rel="noopener noreferrer">
                {label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
};

export default Footer;
