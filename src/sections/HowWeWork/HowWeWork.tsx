import { BlockHeading } from "@/components/BlockHeading/BlockHeading";
import { ConceptStepIcon } from "@/components/Icons/ConceptStepIcon/ConceptStepIcon";
import { DesignStepIcon } from "@/components/Icons/DesignStepIcon/DesignStepIcon";
import { IdeaStepIcon } from "@/components/Icons/IdeaStepIcon/IdeaStepIcon";
import { PerfectionStepIcon } from "@/components/Icons/PerfectionStepIcon/PerfectionStepIcon";
import { siteCopy } from "@/config/copy";

import Image from "next/image";
import type { ComponentType } from "react";

import styles from "./HowWeWork.module.scss";

const stepDescription = siteCopy.howWeWork.stepDescription;

type StepIconProps = {
  className?: string;
};

const steps: {
  id: string;
  number: string;
  title: string;
  Icon: ComponentType<StepIconProps>;
  imageSrc: string;
  imageAlt: string;
  reverse: boolean;
}[] = [
  {
    id: "concept",
    number: "01",
    title: "Concept & Details",
    Icon: ConceptStepIcon,
    imageSrc: "/images/services/howWeWork/step1.png",
    imageAlt: "Team discussing interior concept",
    reverse: false,
  },
  {
    id: "idea",
    number: "02",
    title: "Idea for Work",
    Icon: IdeaStepIcon,
    imageSrc: "/images/services/howWeWork/step2.png",
    imageAlt: "Designers collaborating on ideas",
    reverse: true,
  },
  {
    id: "design",
    number: "03",
    title: "Design",
    Icon: DesignStepIcon,
    imageSrc: "/images/services/howWeWork/step3.png",
    imageAlt: "Kitchen interior design",
    reverse: false,
  },
  {
    id: "perfection",
    number: "04",
    title: "Perfection",
    Icon: PerfectionStepIcon,
    imageSrc: "/images/services/howWeWork/step4.png",
    imageAlt: "Finished interior details",
    reverse: true,
  },
];

export function HowWeWork() {
  return (
    <section className={styles.section} aria-labelledby="how-we-work-heading">
      <div className="container">
        <div className={styles.panel}>
          <BlockHeading
            title="How We Work"
            subtitle={siteCopy.howWeWork.subtitle}
            as="h2"
            align="center"
            className={styles.heading}
            id="how-we-work-heading"
          />
          <div className={styles.steps}>
            {steps.map((step) => {
              const { Icon } = step;
              const rowClassName = [
                styles.step,
                step.reverse ? styles.stepReverse : "",
              ]
                .filter(Boolean)
                .join(" ");

              return (
                <article key={step.id} className={rowClassName}>
                  <div className={styles.image}>
                    <Image
                      src={step.imageSrc}
                      alt={step.imageAlt}
                      width={453}
                      height={486}
                      sizes="(max-width: 768px) 100vw, 453px"
                      className={styles.imagePhoto}
                    />
                  </div>
                  <div className={styles.content}>
                    <div className={styles.stepMeta}>
                      <Icon className={styles.stepIcon} />
                      <span className={styles.stepNumber} aria-hidden="true">
                        {step.number}
                      </span>
                    </div>
                    <div className={styles.stepInfo}>
                      <h3 className={styles.stepTitle}>{step.title}</h3>
                      <p className={styles.stepDescription}>{stepDescription}</p>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
