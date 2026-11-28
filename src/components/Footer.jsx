import { Container, Row, Col } from "react-bootstrap";
import linkedinIcon from "../assets/icons/linkedin.png";
import githubIcon from "../assets/icons/github.png";
import uwuLogo from "../assets/icons/uwu-logo.png";

function Footer() {
  return (
    <footer className="footer">
      <Container>
        <Row className="align-items-center">
          <Col size={12} sm={6} className="footer-brand">
            <a href="#home" className="brand-logo">
              <span className="brand-mark">
                <img src={uwuLogo} alt="Logo" />
              </span>
            </a>
            <p>© {new Date().getFullYear()} Ricardo · Full Stack Developer</p>
          </Col>
          <Col size={12} sm={6} className="text-center text-sm-end">
            <div className="social-icon">
              <a
                href="https://www.linkedin.com/in/soulofkarma/"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
              >
                <img src={linkedinIcon} alt="LinkedIn" />
              </a>
              <a
                href="https://github.com/SoulOfKarma"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
              >
                <img src={githubIcon} alt="GitHub" className="icon-github" />
              </a>
            </div>
          </Col>
        </Row>
      </Container>
    </footer>
  );
}

export default Footer;
