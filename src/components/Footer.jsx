import styles from './footer.module.css';
import { Link } from "react-router-dom";

const Footer = () => {
  
  const anioActual = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <ul className={styles.footerNav}>
         <Link to="/nosotros" className={styles.footerLink}>Nosotros</Link>
        <li>
          <a href="#" className={styles.footerLink}>Privacidad</a>
        </li>
      </ul>
      <p className={styles.copyright}>
        © {anioActual} Tienda Online . Todos los derechos reservados.
      </p>
    </footer>
  );
}

export default Footer;