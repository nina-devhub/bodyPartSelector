import styles from "./styles/Bodyparts.module.scss";

function Footer({ bodyParts }: any) {
  return (
    <div className={styles.footer}>
      <div className={styles.footerHeadline}>Auswahl:</div>
      <div className={styles.footerList}>{bodyParts.map((part: string) => (<p>{part}</p>))}</div>
    </div>
  );
}

export default Footer;
