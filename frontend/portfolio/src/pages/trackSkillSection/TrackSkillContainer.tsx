import styles from "./TrackContainer.module.css";

const Languages: string[] = [
  // Frontend
  "HTML",
  "CSS3",
  "Tailwind CSS",
  "JavaScript",
  "TypeScript",
  "React",
  "Vue.js",
  "Next.js",

  // Backend
  "Node.js",
  "Express.js",
  "Python",
  "Django",
  "Flask",
  "REST APIs",

  // Database
  "MongoDB",
  "SQLite",
  "PostgreSQL",
  "DynamoDB",
  "Prisma",

  // Cloud Development
  "AWS",
  "AWS IAM",
  "AWS Lambda",
  "API Gateway",
  "Amazon S3",
  "Serverless",

  // DevOps
  "Docker",
  "Docker Compose",
  "Git",
  "GitHub",
  "Linux",
  "Bash",
  "CI/CD",
  "GitHub Actions",
  "Nginx",
  "Terraform"
];
export default function TrackSkillContainer() {
  const loop = [...Languages];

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
