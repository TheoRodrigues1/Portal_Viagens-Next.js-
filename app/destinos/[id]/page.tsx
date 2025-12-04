import { notFound } from 'next/navigation';
import Link from 'next/link';
import { getDestinationById, destinations } from '@/data/destinations';
import styles from './page.module.css';

interface DestinationPageProps {
  params: Promise<{ id: string }>;
}

export async function generateStaticParams() {
  return destinations.map((destination) => ({
    id: destination.id,
  }));
}

export default async function DestinationPage({ params }: DestinationPageProps) {
  const { id } = await params;
  const destination = getDestinationById(id);

  if (!destination) {
    notFound();
  }

  return (
    <div className={styles.container}>
      <Link href="/" className={styles.backButton}>
        ← Voltar para destinos
      </Link>

      <div className={styles.hero}>
        <img 
          src={destination.image} 
          alt={destination.name}
          className={styles.heroImage}
        />
        <div className={styles.heroOverlay}>
          <h1 className={styles.title}>{destination.name}</h1>
          <p className={styles.country}>📍 {destination.country}</p>
        </div>
      </div>

      <div className={styles.content}>
        <div className={styles.mainInfo}>
          <div className={styles.infoCard}>
            <h2 className={styles.sectionTitle}>Sobre o Destino</h2>
            <p className={styles.description}>{destination.description}</p>
          </div>

          <div className={styles.statsGrid}>
            <div className={styles.statCard}>
              <span className={styles.statIcon}>⭐</span>
              <div>
                <p className={styles.statLabel}>Avaliação</p>
                <p className={styles.statValue}>{destination.rating}/5.0</p>
              </div>
            </div>
            
            <div className={styles.statCard}>
              <span className={styles.statIcon}>⏱️</span>
              <div>
                <p className={styles.statLabel}>Duração</p>
                <p className={styles.statValue}>{destination.duration}</p>
              </div>
            </div>
            
            <div className={styles.statCard}>
              <span className={styles.statIcon}>💰</span>
              <div>
                <p className={styles.statLabel}>A partir de</p>
                <p className={styles.statValue}>R$ {destination.price.toLocaleString('pt-BR')}</p>
              </div>
            </div>
            
            <div className={styles.statCard}>
              <span className={styles.statIcon}>🌤️</span>
              <div>
                <p className={styles.statLabel}>Melhor Época</p>
                <p className={styles.statValue}>{destination.bestTimeToVisit}</p>
              </div>
            </div>
          </div>

          <div className={styles.infoCard}>
            <h2 className={styles.sectionTitle}>Principais Atrações</h2>
            <ul className={styles.list}>
              {destination.highlights.map((highlight, index) => (
                <li key={index} className={styles.listItem}>
                  <span className={styles.listIcon}>✨</span>
                  {highlight}
                </li>
              ))}
            </ul>
          </div>

          <div className={styles.infoCard}>
            <h2 className={styles.sectionTitle}>Atividades Disponíveis</h2>
            <div className={styles.activitiesGrid}>
              {destination.activities.map((activity, index) => (
                <div key={index} className={styles.activityTag}>
                  {activity}
                </div>
              ))}
            </div>
          </div>

          <button className={styles.bookButton}>
            Reservar Agora - R$ {destination.price.toLocaleString('pt-BR')}
          </button>
        </div>
      </div>
    </div>
  );
}
