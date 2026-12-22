import { Container } from "@/components/layout/Container";
import { BackToTopButton } from "@/components/layout/BackToTopButton";
import { PRIMARY_NAVIGATION } from "@/data/navigation";
import { SITE_METADATA } from "@/data/site";
import { FaGithub, FaLinkedinIn } from "react-icons/fa6";
import { HiOutlineEnvelope } from "react-icons/hi2";
import { Link } from "react-router";

export function Footer() {
  const directoryItems = PRIMARY_NAVIGATION.filter((item) => item.route !== "/");

  return (
    <footer className="site-footer">
      <Container className="site-footer-main">
        <section className="footer-identity" aria-label="The Open Workshop">
          <Link className="footer-brand" to="/" aria-label="Heet Patel — The Open Workshop home">
            <span className="navbar-monogram" aria-hidden="true">
              HP
            </span>
            <span>
              <strong>Heet Patel</strong>
              <span>The Open Workshop</span>
            </span>
          </Link>
          <p>Always learning. Always building.</p>
          <nav aria-label="Public contact links">
            <ul className="footer-social-links">
              <li>
                <a
                  className="footer-icon-link"
                  href={SITE_METADATA.contact.github}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <FaGithub aria-hidden="true" />
                  <span className="sr-only">GitHub (opens in a new tab)</span>
                </a>
              </li>
              <li>
                <a
                  className="footer-icon-link"
                  href={SITE_METADATA.contact.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <FaLinkedinIn aria-hidden="true" />
                  <span className="sr-only">LinkedIn (opens in a new tab)</span>
                </a>
              </li>
              <li>
                <a className="footer-icon-link" href={SITE_METADATA.contact.email}>
                  <HiOutlineEnvelope aria-hidden="true" />
                  <span className="sr-only">Email Heet Patel</span>
                </a>
              </li>
            </ul>
          </nav>
        </section>

        <nav className="footer-directory" aria-label="Workshop directory">
          <h2>Workshop directory</h2>
          <ul>
            {directoryItems.map((item) => (
              <li key={item.route}>
                <Link to={item.route}>{item.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
      </Container>
      <Container className="site-footer-bottom">
        <p>© {new Date().getFullYear()} Heet Patel</p>
        <p className="font-mono">Workshop · {SITE_METADATA.version}</p>
        <BackToTopButton />
      </Container>
    </footer>
  );
}
