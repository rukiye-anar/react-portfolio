import { Link } from "react-router-dom";
function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-container">
        <div className="footer-section footer-about">
          <h3>Portfolyo Sitem</h3>
          <p>
            Bu siteyi React ve CSS ile oluşturdum. Burada projelerimi ve
            deneyimlerimi paylaşıyorum.
          </p>
        </div>
        <div className="footer-section footer-links">
          <h4>Hızlı Linkler</h4>
          <ul>
            <li>
              <Link to="/">Anasayfa</Link>
            </li>
            <li>
              <Link to="/About">Hakkımda</Link>
            </li>
            <li>
              <Link to="/Project">Projeler</Link>
            </li>
            <li>
              <Link to="/Contact">İletişim</Link>
            </li>
          </ul>
        </div>
        <div className="footer-section footer-social">
          <h4>Beni Takip Edin</h4>
          <div className="social-links">
            <a
              href="https://github.com/rukiye-anar"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Github Profilim"
            >
              <i className="fab fa-github"></i>
            </a>
            <a
              href="https://www.linkedin.com/in/rukiyeanar/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn Profilim"
            >
              <i className="fab fa-linkedin-in"></i>
            </a>
            <a
              href="httpsS://twitter.com/kullanici-adiniz"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Twitter Profilim"
            >
              <i className="fab fa-twitter"></i>
            </a>
          </div>
        </div>
      </div>

      <div className="footer-bottom-bar">
        <p>&copy; 2025 Rukiye ANAR. Tüm hakları saklıdır.</p>
      </div>
    </footer>
  );
}

export default Footer;
