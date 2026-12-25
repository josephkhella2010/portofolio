import styles from "./TrackContainer.module.css";

const Languages: string[] = [
  // Frontend
  "HTML",
  "CSS3",
  "Tailwind CSS",
  "JavaScript",
  "TypeScript",
  "React",
  "Docker",
  "CI/CD",
  "Node.js",
  "Express.js",
  "Python",
  "Django",
  "Flask",
  "REST APIs",
  "AWS",
  "AWS IAM",
  "AWS Lambda",
  "API Gateway",
  "Amazon S3",
  "Serverless",
  "DynamoDB",
  "MongoDB",
  "PostgreSQL",
  "Prisma",
  "Git",
  "GitHub",
  "Linux",
  "Bash",
  "GitHub Actions",
  "Vue.js",
  "Next.js"
];
export default function TrackSkillContainer() {
  const loop = [...Languages, ...Languages];

  return (
    <div className={styles.trackSkillMainContainer}>
      <div className={styles.trackSkillContainer}>
        <div className={styles.trackSkillSection}>
          {loop &&
            loop.map((lang, index) => {
              return (
                <div key={index} className={styles.trackSkillContent}>
                  <p>{lang}</p>
                </div>
              );
            })}
        </div>
      </div>
    </div>
  );
}
