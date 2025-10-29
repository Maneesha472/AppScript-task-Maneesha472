import styles from '../styles/Home.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.subscribe}>
        <input type="email" placeholder="Enter your email" />
        <button>SUBSCRIBE</button>
      </div>

      <div className={styles.contact}>
        <p>📞 +44 221 133 5908</p>
        <p>📧 customercare@mettamuse.com</p>
        <p>💱 Currency: USD (converted to EUR)</p>
      </div>

      <div className={styles.links}>
        <div>
          <h4>metta muse</h4>
          <ul>
            <li>About Us</li>
            <li>Designers</li>
            <li>Contact Us</li>
          </ul>
        </div>
        <div>
          <h4>Quick Links</h4>
          <ul>
            <li>Orders & Shipping</li>
            <li>FAQs</li>
            <li>Privacy Policy</li>
          </ul>
        </div>
      </div>

      <div className={styles.payments}>
        <p>Accepted: Google Pay, PayPal, Visa, Mastercard, Apple Pay</p>
      </div>

      <p>© 2022 mettamuse. All rights reserved.</p>
    </footer>
  );
}
