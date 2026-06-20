import styles from "./Team.module.scss";
import { siteCopy } from "@/config/copy";
import { TeamFlipCard } from "./TeamFlipCard";

const imagePath = "/images/about/team";

const teamMembers = [
  {
    id: "member-1",
    photo: `${imagePath}/person1.png`,
    photoAlt: "Michael Carter portrait",
    name: "Michael Carter",
    role: "Project Lead, USA",
    phone: "+1 (378) 400-1234",
    email: "michael@interno.com",
  },
  {
    id: "member-2",
    photo: `${imagePath}/person2.png`,
    photoAlt: "Sophia Reed portrait",
    name: "Sophia Reed",
    role: "Interior Stylist, UK",
    phone: "+1 (378) 400-5678",
    email: "sophia@interno.com",
  },
  {
    id: "member-3",
    photo: `${imagePath}/person4.png`,
    photoAlt: "Natasha Julie portrait",
    name: "Natasha Julie",
    role: "Design, Australia",
    phone: "+1 (378) 400-1234",
    email: "julie@interno.com",
  },
  {
    id: "member-4",
    photo: `${imagePath}/person3.png`,
    photoAlt: "Emma Brooks portrait",
    name: "Emma Brooks",
    role: "Decoration, Canada",
    phone: "+1 (378) 400-9012",
    email: "emma@interno.com",
  },
] as const;

export function Team() {
  return (
    <section className={styles.section} aria-labelledby="team-heading">
      <div className="container">
        <div className={styles.wrapper}>
          <h2 id="team-heading" className={styles.heading}>
            <span>{siteCopy.team.headingLine1}</span>
            <span>{siteCopy.team.headingLine2}</span>
          </h2>
          <div className={styles.grid}>
            {teamMembers.map((member) => (
              <TeamFlipCard key={member.id} {...member} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
