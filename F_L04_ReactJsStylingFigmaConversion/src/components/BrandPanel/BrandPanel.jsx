import styles from "./BrandPanel.module.css";
import logo from "../../assets/logo.svg";

export default function BrandPanel() {
    return (
        <section className={styles.left}>
            <h1 className={styles.tagline}>
                Need webdesign
                <br />
                for your business?
                <br />
                <strong>Design Spacee</strong>
                <br />
                will help you.
            </h1>

            <img className={styles.logo} src={logo} alt="Design Spacee logo" />

            <p className={styles.link}>figma.com/@designspacee</p>
        </section>
    );
}
