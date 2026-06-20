import styles from "./ServiceDetails.module.scss";

type ServiceDetailsProps = {
  title: string;
  lead: string;
  body: readonly string[];
};

export function ServiceDetails({ title, lead, body }: ServiceDetailsProps) {
  return (
    <section className={styles.section} aria-labelledby="service-details-heading">
      <div className="container">
        <div className={styles.layout}>
          <h2 id="service-details-heading" className={styles.title}>
            {title}
          </h2>
          <div className={styles.content}>
            <p className={styles.lead}>{lead}</p>
            {body.map((paragraph, index) => (
              <p key={index} className={styles.body}>
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
