import styles from "./LoginPage.module.css";
import LoginForm from "../LoginForm/LoginForm";
import leaf from "../../assets/leaf.jpg";

export default function LoginPage() {
    return (
        <div className={styles.card}>
            <img className={styles.image} src={leaf} alt="Green leaves" />

            <section className={styles.right}>
                <LoginForm />
            </section>
        </div>
    );
}
