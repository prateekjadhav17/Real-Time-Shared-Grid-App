import { useState } from 'react';
import styles from './Overlay.module.css';

export default function Overlay({ onJoin }) {
    const [name, setName] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();
        if (name.trim()) {
            onJoin(name);
        }
    };

    return (
        <div className={styles.overlay}>
            <div className={styles.card}>
                <h1 className={styles.title}>Welcome</h1>
                <p className={styles.subtitle}>Enter your name!</p>
                <form onSubmit={handleSubmit}>
                    <input
                        type="text"
                        className={styles.input}
                        placeholder="Your Name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        autoFocus
                    />
                    <button type="submit" className={styles.button}>
                        Start The Game
                    </button>
                </form>
            </div>
        </div>
    );
}
