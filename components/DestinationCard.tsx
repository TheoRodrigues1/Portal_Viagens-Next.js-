import Link from 'next/link';
import { Destination } from '@/types/destination';
import styles from './DestinationCard.module.css';

interface DestinationCardProps {
  destination: Destination;
}

export default function DestinationCard({ destination }: DestinationCardProps) {
  return (
    <Link href={`/destinos/${destination.id}`} className={styles.card}>
      <div className={styles.imageContainer}>
        <img 
          src={destination.image} 
          alt={destination.name}
          className={styles.image}
        />
        <div className={styles.rating}>
          ⭐ {destination.rating}
        </div>
      </div>
      
      <div className={styles.content}>
        <h2 className={styles.title}>{destination.name}</h2>
        <p className={styles.country}>📍 {destination.country}</p>
        <p className={styles.description}>{destination.description}</p>
        
        <div className={styles.details}>
          <div className={styles.detail}>
            <span className={styles.icon}>⏱️</span>
            <span>{destination.duration}</span>
          </div>
          <div className={styles.detail}>
            <span className={styles.icon}>💰</span>
            <span>R$ {destination.price.toLocaleString('pt-BR')}</span>
          </div>
        </div>
        
        <button className={styles.button}>
          Ver detalhes →
        </button>
      </div>
    </Link>
  );
}
