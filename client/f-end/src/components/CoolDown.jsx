
import styles from './CoolDown.module.css';

export default function CoolDown({ cooldown }) {

    let lessgoStyle = {
        backgroundColor: '#a3d1c1',
        border: '0.4rem solid #005303',
        color: '#005303',

    }
    let cooldownStyle = {
        backgroundColor: '#a3c1d1',
        border: '0.4rem solid #004c53',
        color: '#004c53',

    }


    const containerStyle = cooldown ? cooldownStyle : lessgoStyle;

    return (
        <div className={styles.cooldownContainer} style={containerStyle}>
            {cooldown ? <h2>Cooldown</h2> : <h2>Lessgo!</h2>}
        </div>
    );
}