import styles from "./Login.module.css";
import BrandPanel from "../BrandPanel/BrandPanel";

export default function Login({ onShowSignUp }) {
    return (
        <div className={styles.login}>
            <BrandPanel />

            <section className={styles.right}>
                <div className={styles.form}>
                    <h2 className={styles.heading}>Sign-in</h2>

                    <input type="email" placeholder="Email" />
                    <input type="password" placeholder="Password" />

                    <button>Login</button>

                    <p className={styles.signup}>
                        Don't have an account?{" "}
                        <a
                            href="#"
                            onClick={(e) => {
                                e.preventDefault();
                                onShowSignUp();
                            }}
                        >
                            Signup Here
                        </a>
                    </p>
                </div>
            </section>
        </div>
    );
}
