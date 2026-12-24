import { useEffect, useMemo, useState } from "react";
import { createUseStyles } from "react-jss";

interface WebSkillType {
  name: string;
  scale: number;
}

const useStyles = createUseStyles({
  progressWrapper: {
    display: "grid",
    gridTemplateColumns: "repeat(4, 1fr)",
    gap: 20,
    width: "100%",
    justifyContent: "center",
    justifyItems: "center",
    padding: "20px",

    "@media (max-width: 1100px)": {
      gridTemplateColumns: "repeat(3, 1fr)"
    },

    "@media (max-width: 850px)": {
      gridTemplateColumns: "repeat(2, 1fr)"
    },

    "@media (max-width: 550px)": {
      gridTemplateColumns: "repeat(1, 1fr)",
      gap: 30
    }
  },

  circle: {
    height: 200,
    width: 200,
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    borderRadius: "50%",
    position: "relative"
  },

  progress: (data: { deg: number }) => ({
    height: "100%",
    width: "100%",
    borderRadius: "50%",
    position: "relative",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",

    boxShadow:
      "0 0 25px rgba(67,54,84,0.9), 0 0 30px rgba(101,102,103,0.6), inset 0 0 20px rgba(67,54,84,0.7), inset 0 0 25px rgba(101,102,103,0.6)",
    filter: "brightness(1.3) saturate(1.3)",

    background: `conic-gradient(
      rgb(67 54 84) ${data.deg}deg,
      rgb(101 102 103 / 94%) ${data.deg}deg
    )`
  }),

  inner: {
    position: "absolute",
    width: "75%",
    height: "75%",
    background: "rgb(114,114,114)",
    borderRadius: "50%"
  },

  valueContainer: {
    position: "absolute",
    textAlign: "center",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    width: "100%",
    flexDirection: "column",

    "& p:nth-child(1)": {
      fontSize: 15,
      fontWeight: 600,
      wordSpacing: "5px",
      width: "80%",
      textAlign: "center"
    },

    "& p:nth-child(2)": {
      fontSize: 12,
      marginTop: 5
    }
  }
});

function ProgressCircle({
  item,
  progress
}: {
  item: WebSkillType;
  progress: number;
}) {
  const deg = (progress * 360) / 100;

  // ✅ Hook is called at the top level of a component
  const classes = useStyles({ deg });

  return (
    <div className={classes.circle}>
      <div className={classes.progress}>
        <div className={classes.inner} />

        <div className={classes.valueContainer}>
          <p>{item.name}</p>
          <p>{progress}%</p>
        </div>
      </div>
    </div>
  );
}

export default function WebExperienceSection() {
  const webSkill: WebSkillType[] = [
    // Frontend Development
    { name: "HTML5", scale: 100 },
    { name: "CSS3", scale: 95 },
    { name: "SCSS", scale: 87 },
    { name: "Bootstrap", scale: 85 },
    { name: "JavaScript", scale: 90 },
    { name: "TypeScript", scale: 90 },
    { name: "React", scale: 85 },
    { name: "Next.js", scale: 75 },
    { name: "Vue.js", scale: 65 },
    { name: "Tailwind CSS", scale: 80 },
    { name: "Figma", scale: 70 },

    // Backend Development
    { name: "Python", scale: 75 },
    { name: "Node.js", scale: 75 },
    { name: "Express.js", scale: 70 },
    { name: "Django", scale: 65 },
    { name: "Flask", scale: 65 },
    { name: "REST APIs", scale: 86 },
    { name: "Prisma", scale: 70 },

    // Database
    { name: "MongoDB", scale: 75 },
    { name: "SQLite", scale: 70 },
    { name: "PostgreSQL", scale: 65 },
    { name: "DynamoDB", scale: 65 },

    // Cloud Development
    { name: "AWS", scale: 70 },
    { name: "AWS IAM", scale: 65 },
    { name: "AWS Lambda", scale: 70 },
    { name: "API Gateway", scale: 65 },
    { name: "Amazon S3", scale: 70 },
    { name: "Serverless", scale: 70 },
    { name: "CloudWatch", scale: 60 },

    // DevOps & Infrastructure
    { name: "Git", scale: 85 },
    { name: "GitHub", scale: 85 },
    { name: "Docker", scale: 75 },
    { name: "CI/CD", scale: 65 },
    { name: "GitHub Actions", scale: 65 },
    { name: "Infrastructure as Code", scale: 55 },
    { name: "Deployment & Monitoring", scale: 65 }
  ];

  const sorted = useMemo(
    () => [...webSkill].sort((a, b) => b.scale - a.scale),
    []
  );

  const [progressVal, setProgressVal] = useState(sorted.map(() => 0));

  useEffect(() => {
    const interval = setInterval(() => {
      setProgressVal((prev) => {
        let done = true;

        const next = prev.map((v, i) => {
          if (v < sorted[i].scale) {
            done = false;
            return v + 1;
          }
          return v;
        });

        if (done) {
          clearInterval(interval);
        }

        return next;
      });
    }, 15);

    return () => clearInterval(interval);
  }, [sorted]);

  // Only need wrapper styles here
  const classes = useStyles({ deg: 0 });

  return (
    <div className={classes.progressWrapper}>
      {sorted.map((item, index) => (
        <ProgressCircle
          key={item.name}
          item={item}
          progress={progressVal[index]}
        />
      ))}
    </div>
  );
}
