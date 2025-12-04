import { destinations } from '@/data/destinations';
import DestinationCard from '@/components/DestinationCard';
import styles from './page.module.css';

export default function DestinosPage() {
  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h1 className={styles.title}>Destinos Turísticos</h1>
        <p className={styles.subtitle}>
          Explore nossa seleção de destinos incríveis ao redor do mundo
        </p>
      </header>

      <main className={styles.main}>
        <div className={styles.grid}>
          {destinations.map((destination) => (
            <DestinationCard 
              key={destination.id} 
              destination={destination} 
            />
          ))}
        </div>
      </main>
    </div>
  );
}
