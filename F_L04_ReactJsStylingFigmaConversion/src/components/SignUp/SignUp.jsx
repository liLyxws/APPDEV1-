import loginStyles from "../Login/Login.module.css";
import styles from "./SignUp.module.css";
import BrandPanel from "../BrandPanel/BrandPanel";

export default function SignUp({ onShowLogin }) {
    return (
        <div className={loginStyles.login}>
            <BrandPanel />

            <section className={loginStyles.right}>
                <div className={loginStyles.form}>
                    <h2 className={styles.heading}>Create Account</h2>

                    <div className={styles.socials}>
                        <button type="button" className={styles.socialBtn}>
                            Sign up with Google
                        </button>
                        <button type="button" className={styles.socialBtn}>
                            Sign up with Facebook
                        </button>
                    </div>

                    <div className={styles.divider}>OR</div>

                    <input type="text" placeholder="Full Name" />
                    <input type="email" placeholder="Email" />
                    <input type="password" placeholder="Password" />

                    <button>Create Account</button>

                    <p className={loginStyles.signup}>
                        Already have an account?{" "}
                        <a
                            href="#"
                            onClick={(e) => {
                                e.preventDefault();
                                onShowLogin();
                            }}
                        >
                            Login
                        </a>
                    </p>
                </div>
            </section>
        </div>
    );
}
