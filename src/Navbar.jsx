import { Link } from "react-router-dom";
function Navbar() {
  return (
    <header className="main-header">
      <div className="header-container">
        <Link to="/" className="header-logo">
          RUKİYE ANAR
        </Link>
        <nav className="main-nav">
           <ul className="nav-links">
        <li>
          <Link to="/">Ana Sayfa</Link>
        </li>
        <li>
          <Link to="/About">Hakkımızda</Link>
        </li>
        <li>
          <Link to="/Contact">İletişim</Link>
        </li>
      </ul>
        </nav>

      </div>
    </header>
  );
}
export default Navbar;
