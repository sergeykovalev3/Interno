import Image from "next/image";

import styles from "./Partners.module.scss";

const partners = [
  {
    id: "partner-1",
    image: "/images/partners/1.png",
  },
  {
    id: "partner-2",
    image: "/images/partners/2.png",
  },
  {
    id: "partner-3",
    image: "/images/partners/3.png",
  },
  {
    id: "partner-4",
    image: "/images/partners/4.png",
  },
  {
    id: "partner-5",
    image: "/images/partners/5.png",
  },
];

export function Partners() {
  return (
    <section className={styles.section}>
      <div className="container">
        <div className={styles.wrapper}>
          {partners.map((partner) => (
            <div key={partner.id} className={styles.partner}>
              <Image
                src={partner.image}
                alt={partner.id}
                width={100}
                height={100}
                className={styles.partnerImage}
                sizes="(max-width: 480px) 180px, (max-width: 768px) 33vw, (max-width: 1024px) 20vw, 100px"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
