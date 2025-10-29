import styles from '../styles/Home.module.css';

export default function Sidebar() {
  return (
    <aside className={styles.sidebar}>
      <h3>FILTERS</h3>
      <ul>
        <li>IDEAL FOR: Baby & Kids</li>
        <li>COLOR: Various</li>
        <li>FABRIC: Cotton, Wool</li>
        <li>SUITABLE FOR: Travel, School</li>
        <li>MATERIALS: Leather, Plush</li>
      </ul>
    </aside>
  );
}
