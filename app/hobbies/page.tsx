import styles from './page.module.css';

const hobbies = [
  { title: '📚 Reading', desc: 'Tech blogs, sci-fi novels, and personal development books' },
  { title: '🏔️ Hiking', desc: 'Exploring mountain trails and nature paths on weekends' },
  { title: '📸 Photography', desc: 'Capturing moments and learning composition techniques' },
  { title: '🎮 Gaming', desc: 'Playing strategy games and exploring indie games' },
  { title: '🍳 Cooking', desc: 'Experimenting with different cuisines and recipes' },
  { title: '✈️ Traveling', desc: 'Discovering new places, cultures, and meeting people' },
  { title: '🎵 Music', desc: 'Listening to various genres and playing guitar' },
  { title: '🧘 Meditation', desc: 'Practicing mindfulness and meditation daily' },
];

export default function HobbiesPage() {
  return (
    <div className={styles.hobbies}>
      <section className={styles.header}>
        <span className={styles.tag}>Beyond Work</span>
        <h1 className={styles.title}>
          My <span className={styles.highlight}>Hobbies</span>
        </h1>
        <p className={styles.subtitle}>
          Things I enjoy when I'm not coding.
        </p>
      </section>

      <section className={styles.content}>
        <div className={styles.grid}>
          {hobbies.map((hobby, i) => (
            <div key={i} className={styles.card}>
              <span className={styles.emoji}>{hobby.title.split(' ')[0]}</span>
              <h3>{hobby.title.split(' ').slice(1).join(' ')}</h3>
              <p>{hobby.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}