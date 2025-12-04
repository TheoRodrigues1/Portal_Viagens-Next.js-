import Link from 'next/link';
import styles from './page.module.css';

export default function Home() {
  return (
    <div className={styles.container}>
      <section className={styles.hero}>
        <h1 className={styles.title}>
          Bem-vindo ao Portal de Viagens
        </h1>
        <p className={styles.subtitle}>
          Descubra destinos incríveis ao redor do mundo e planeje sua próxima aventura
        </p>
        <Link href="/destinos" className={styles.button}>
          Explorar Destinos →
        </Link>
      </section>

      <section className={styles.features}>
        <div className={styles.feature}>
          <span className={styles.featureIcon}>🌍</span>
          <h3 className={styles.featureTitle}>Destinos Incríveis</h3>
          <p className={styles.featureText}>
            Explore os lugares mais fascinantes do planeta
          </p>
        </div>
        
        <div className={styles.feature}>
          <span className={styles.featureIcon}>⭐</span>
          <h3 className={styles.featureTitle}>Avaliações Reais</h3>
          <p className={styles.featureText}>
            Veja avaliações e experiências de outros viajantes
          </p>
        </div>
        
        <div className={styles.feature}>
          <span className={styles.featureIcon}>💰</span>
          <h3 className={styles.featureTitle}>Melhores Preços</h3>
          <p className={styles.featureText}>
            Encontre as melhores ofertas para sua viagem
          </p>
        </div>
      </section>
    </div>
  );
}
