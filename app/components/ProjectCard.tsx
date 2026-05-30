import styles from './ProjectCard.module.css';

interface ProjectProps {
  title: string;
  description: string;
  tech: string[];
  link: string;
  color: string;
}

const ProjectCard = ({ title, description, tech, link, color }: ProjectProps) => {
  return (
    <a href={link} className={styles.card} style={{ '--accent': color } as React.CSSProperties}>
      <div className={styles.accentBar}></div>
      <div className={styles.content}>
        <h3 className={styles.title}>{title}</h3>
        <p className={styles.description}>{description}</p>
        <div className={styles.tech}>
          {tech.map((t) => (
            <span key={t} className={styles.techTag}>{t}</span>
          ))}
        </div>
        <span className={styles.link}>View Project →</span>
      </div>
    </a>
  );
};

export default ProjectCard;