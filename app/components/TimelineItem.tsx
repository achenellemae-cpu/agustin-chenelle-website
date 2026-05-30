import styles from './TimelineItem.module.css';

interface TimelineProps {
  year: string;
  title: string;
  institution: string;
  description: string;
}

const TimelineItem = ({ year, title, institution, description }: TimelineProps) => {
  return (
    <div className={styles.item}>
      <div className={styles.dot}></div>
      <div className={styles.content}>
        <span className={styles.year}>{year}</span>
        <h3 className={styles.title}>{title}</h3>
        <p className={styles.institution}>{institution}</p>
        <p className={styles.description}>{description}</p>
      </div>
    </div>
  );
};

export default TimelineItem;