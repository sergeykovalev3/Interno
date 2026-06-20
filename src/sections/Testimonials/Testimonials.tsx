import { BlockHeading } from "@/components/BlockHeading/BlockHeading";
import { siteCopy } from "@/config/copy";

import Image from "next/image";

import styles from "./Testimonials.module.scss";

const pathToImages = "/images/testimonials";

const testimonials = [
  {
    id: "testimonial-1",
    name: "Natasha Reed",
    location: "Miami, USA",
    text: "Every detail felt considered — our home finally matches how we actually live.",
    image: `${pathToImages}/avatar1.jpg`,
  },
  {
    id: "testimonial-2",
    name: "Raymond Galario",
    location: "Sydney, Australia",
    text: "Clear communication from day one, and the finished interior exceeded expectations.",
    image: `${pathToImages}/avatar2.jpg`,
  },
  {
    id: "testimonial-3",
    name: "Benny Roll",
    location: "London, UK",
    text: "Thoughtful design choices made the whole renovation smooth and stress-free.",
    image: `${pathToImages}/avatar3.jpg`,
  },
];

export function Testimonials() {
  return (
    <section className={styles.section}>
      <div className="container">
        <div className={styles.wrapper}>
          <BlockHeading
            title={siteCopy.testimonials.title}
            as="h2"
            align="center"
          />
          <div className={styles.testimonialsWrapper}>
            {testimonials.map((testimonial) => (
              <div key={testimonial.id} className={styles.testimonialItem}>
                <div className={styles.testimonialHead}>
                  <div className={styles.testimonialImage}>
                    <Image
                      src={testimonial.image}
                      alt={testimonial.name}
                      fill
                      sizes="(max-width: 768px) 56px, 77px"
                    />
                  </div>
                  <div className={styles.testimonialInfo}>
                    <h3 className={styles.testimonialName}>
                      {testimonial.name}
                    </h3>
                    <span className={styles.testimonialLocation}>
                      {testimonial.location}
                    </span>
                  </div>
                </div>
                <p className={styles.testimonialText}>{testimonial.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
