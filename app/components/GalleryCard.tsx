import Image from 'next/image';
import styles from './GalleryCard.module.css';

interface GalleryProps {
  src: string;
  alt: string;
}

const GalleryCard = ({ src, alt }: GalleryProps) => {
  return (
    <div className={styles.card}>
      <Image 
        src={src} 
        alt={alt} 
        width={400} 
        height={300}
        className={styles.image}
      />
      <div className={styles.overlay}>
        <p>{alt}</p>
      </div>
    </div>
  );
};

export default GalleryCard;