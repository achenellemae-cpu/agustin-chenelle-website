import styles from './SkillCard.module.css';

interface SkillCardProps {
  name: string;
  icon: string;
  description: string;
}

export default function SkillCard({ name, icon, description }: SkillCardProps) {
  return (
    <div className={styles.card}>
      <span className={styles.icon}>{icon}</span>
      <h3 className={styles.name}>{name}</h3>
      <p className={styles.description}>{description}</p>
    </div>
  );
}