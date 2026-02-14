import styles from './Leaderboard.module.css';

export default function Leaderboard({ leaderboard }) {
    return (
        <div className={styles.leaderboardContainer}>
            <h3 className={styles.title}>Leaderboard</h3>
            <ul className={styles.list}>
                {leaderboard.map((user, index) => (
                    <li key={index} className={styles.item}>
                        <div style={{ display: 'flex', alignItems: 'center' }}>
                            <span
                                className={styles.colorDot}
                                style={{ backgroundColor: user.color }}
                            ></span>
                            <span className={styles.name}>
                                {index + 1}. {user.name} ({user.score} blocks) {user.online ? "" : "Offline"}
                            </span>
                        </div>
                    </li>
                ))}
            </ul>
        </div>
    );
}
