import NavBar from './Navbar';
import styles from './Header.module.css';

const Header = ({contadorEnCarrito = 0}) => {
  return (
    <header className={styles.header}>
      <div className={styles.logo}>
        Tienda Online
      </div>
      <div className={styles.navbarContainer}>
        <NavBar/>
      </div>
    </header>   
  );
};

export default Header;
