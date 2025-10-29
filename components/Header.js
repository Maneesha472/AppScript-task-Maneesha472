import styles from '../styles/Home.module.css';

export default function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.logo}>LOGO</div>

      <nav className={styles.navMenu}>
        <ul>
          <li>SHOP</li>
          <li>SKILLS</li>
          <li>STORIES</li>
          <li>ABOUT</li>
          <li>CONTACT US</li>
        </ul>
      </nav>

      <div className={styles.navIcons}>
        <span>🔍</span>
        <span>👤</span>
        <span>🛒</span>
        <span>ENG</span>
      </div>
    </header>
  );
}
