import styles from "./css/Home.module.css";
import { useNavigate } from "react-router-dom";

export default function Home() {
      const navigate = useNavigate();
  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <h1 className={styles.title}>Welcome to PopX</h1>
        <p className={styles.description}>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit.
        </p>

        <button  onClick={() => navigate("/signup")} className={styles.primaryButton}>
          Create Account
        </button>

        <button onClick={() => navigate("/login")} className={styles.secondaryButton}>
          Already Registered? Login
        </button>
      </div>
    </div>
  );
}
