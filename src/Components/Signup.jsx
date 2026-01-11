import styles from "./Signup.module.css";
import iphone from "../../public/Apple-iPhone-16-Pro-Max_featured-image-packshot-review-removebg-preview.png";
import { Link } from "react-router-dom";
function Signup() {
  return (
    <div className={styles.wrapper}>
      <div className={styles.container}>

        {/* Image Box */}
        <div className={styles.imageBox}>
          <img src={iphone} alt="iPhone" />
          <h2>Your Apple ID</h2>
          <p>
            One account to access Apple services, devices,
            and your personal data securely.
          </p>
        </div>

        {/* Signup Box */}
        <div className={styles.formBox}>
          <div className={styles.logo}><img src="./public/download-removebg-preview4.png" alt="" /></div>

          <h1 className={styles.title}>
            Create your <span>Apple ID</span>
          </h1>

          <div className={styles.row}>
            <div className={styles.field}>
              <input type="text" required />
              <label>First name</label>
            </div>

            <div className={styles.field}>
              <input type="text" required />
              <label>Last name</label>
            </div>
          </div>

          <div className={styles.field}>
            <input type="email" required />
            <label>Email address</label>
          </div>

          <div className={styles.field}>
            <input type="password" required />
            <label>Password</label>
          </div>

          <div className={styles.field}>
            <input type="password" required />
            <label>Confirm password</label>
          </div>

          <button className={styles.button}>Create Apple ID</button>

          <div className={styles.links}>
            <span>Already have an Apple ID?</span>
            <span><Link to="/login">Sign in</Link></span>
          </div>
        </div>

      </div>
    </div>
  );
}
export default Signup