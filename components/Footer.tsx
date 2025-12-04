import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.section}>
          <h3 className={styles.title}>🌍 Portal de Viagens</h3>
          <p className={styles.text}>
            Descubra os melhores destinos ao redor do mundo
          </p>
        </div>
        
        <div className={styles.section}>
          <h4 className={styles.subtitle}>Contato</h4>
          <p className={styles.text}>contato@portalviagens.com</p>
          <p className={styles.text}>+55 (11) 9999-9999</p>
        </div>
        
        <div className={styles.section}>
          <h4 className={styles.subtitle}>Redes Sociais</h4>
          <div className={styles.social}>
            <span className={styles.socialIcon}>📘</span>
            <span className={styles.socialIcon}>📸</span>
            <span className={styles.socialIcon}>🐦</span>
          </div>
        </div>
      </div>
      
      <div className={styles.bottom}>
        <p className={styles.copyright}>
          © 2025 Portal de Viagens. Todos os direitos reservados.
        </p>
      </div>
    </footer>
  );
}
