import styles from './Footer.module.css'

export const Footer = ({ completedTask }) => {
    if (completedTask) {
        return (
        <footer>
            <code className={styles.footer}>
                Avec TaskFlow t'as elimine {completedTask} tache
                {completedTask > 1 ? "s" : ""} !
            </code>
        </footer>
        )
    }

    return null;
}