import styles from "./Login.module.css";
import iphone from "../../public/pngimg.com - iphone17_PNG32.png";
import { Link } from "react-router-dom";
export default function Login() {
  return (
    <div className={styles.wrapper}>
      <div className={styles.container}>

        {/* Image Box */}
        <div className={styles.imageBox}>
          <img src={iphone} alt="iPhone" />
          <h2>Everything Apple.</h2>
          <p>One secure Apple ID for all your devices.</p>
        </div>

        {/* Form Box */}
        <div className={styles.formBox}>
          <div className={styles.logo}><img src="./public/download-removebg-preview4.png" alt="" /></div>

          <h1 className={styles.title}>
            Sign in with <span>Apple ID</span>
          </h1>

          <div className={styles.field}>
            <input type="email" required />
            <label>Apple ID</label>
          </div>

          <div className={styles.field}>
            <input type="password" required />
            <label>Password</label>
          </div>

          <button className={styles.button}>→</button>

          <div className={styles.links}>
            <span>Forgot Apple ID?</span>
            <span><Link to="/signup">Create Apple ID</Link></span>
          </div>
        </div>

      </div>
    </div>
  );
}
