import styles from "./LoginForm.module.css";
import googleIcon from "../../assets/google.svg";
import facebookIcon from "../../assets/facebook.svg";

export default function LoginForm() {
    return (
        <div className={styles.content}>
            <h1 className={styles.title}>
                <span className={styles.hello}>Hello,</span>{" "}
                <span className={styles.name}>Guyss!</span>
            </h1>

            <div className={styles.tabs}>
                <span className={styles.tabActive}>Login</span>
                <span className={styles.tab}>SignUp</span>
            </div>

            <form className={styles.form}>
                <input
                    className={styles.input}
                    type="email"
                    placeholder="Enter your email"
                />
                <input
                    className={styles.input}
                    type="password"
                    placeholder="Enter Password"
                />

                <button className={styles.button} type="button">
                    Login
                </button>
            </form>

            <p className={styles.or}>Or</p>

            <div className={styles.socials}>
                <img className={styles.icon} src={googleIcon} alt="Google" />
                <img className={styles.icon} src={facebookIcon} alt="Facebook" />
            </div>
        </div>
    );
}
