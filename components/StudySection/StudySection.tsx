import type { ReactNode } from "react";
import styles from "./StudySection.module.css";

type StudySectionProps = {
  id: string;
  title: string;
  topics: {
    title: string;
    subsections: {
      title: string;
      content?: ReactNode;
    }[];
  }[];
};

export default function StudySection({
  id,
  title,
  topics,
}: StudySectionProps) {
  return (
    <section className={styles.section} id={id}>
      <h2 className={styles.sectionTitle}>{title}</h2>
      {topics.map((topic) => (
        <article className={styles.topic} key={topic.title}>
          <h3 className={styles.topicTitle}>{topic.title}</h3>
          <div className={styles.content}>
            {topic.subsections.map((subsection) => (
              <div
                className={styles.subsection}
                key={`${topic.title}-${subsection.title}`}
              >
                <h4 className={styles.subsectionTitle}>{subsection.title}</h4>
                {subsection.content && (
                  <div className={styles.subsectionContent}>
                    {typeof subsection.content === "string" ? (
                      <p>{subsection.content}</p>
                    ) : (
                      subsection.content
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>
        </article>
      ))}
    </section>
  );
}
