import { NavLink } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import './Header.css';


function getNavLinkClass({ isActive }: { isActive: boolean }) {
  return isActive
    ? 'header__nav-link header__nav-link_active'
    : 'header__nav-link';
}

function Header() {
      const {  currentUser, isAuthenticated, logout } =  useAuth();
      const navigate = useNavigate();

  
      function handleLogout() {
      logout();
      navigate("/login");
    }

  return (
    <header className="header page__section">
        <img
            alt="Around the U.S logo"
            className="logo header__logo"
            src="/images/logo.svg"
        />
          {isAuthenticated ? (
            <>
            <p className="header__text">{currentUser?.email}</p>
            <NavLink to="/" className={getNavLinkClass}>
            Recetas
          </NavLink>
          <button className="header__logout-btn"  onClick={handleLogout}>Cerrar sesión</button>
          </>
          ) : (
          <>
          <NavLink to="/login" className={getNavLinkClass}>
            Iniciar sesión
          </NavLink>
          <NavLink to="/register" className={getNavLinkClass}>
            Registrarse
          </NavLink>
          </>
          )}
    </header>
  );
}

export default Header;