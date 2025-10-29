import styles from '../styles/Home.module.css';

export default function SortOptions() {
  return (
    <div className={styles.sort}>
      <label htmlFor="sort">Sort By:</label>
      <select id="sort">
        <option>RECOMMENDED</option>
        <option>NEWEST FIRST</option>
        <option>POPULAR</option>
        <option>PRICE: HIGH TO LOW</option>
        <option>PRICE: LOW TO HIGH</option>
      </select>
    </div>
  );
}
