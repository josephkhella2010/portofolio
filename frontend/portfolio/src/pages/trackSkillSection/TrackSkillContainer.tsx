import { createUseStyles } from "react-jss";

const Languages: string[] = [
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

const useStyles = createUseStyles({
  trackSkillMainContainer: {
    padding: "50px 30px",
    display: "flex",
    justifyContent: "center",
    alignItems: "center"
  },

  trackSkillContainer: {
    width: "90%",
    height: "100px",
    overflow: "hidden",
    position: "relative",
    backgroundColor: "rgb(52, 30, 70)",
    display: "flex",
    alignItems: "center",
    borderRadius: "10px",
    boxShadow: `
      0px 0px 3px 3px rgba(249, 249, 249, 0.099),
      0px 0px 5px 5px rgba(249, 249, 249, 0.099),
      0px 0px 8px 8px rgba(249, 249, 249, 0.099),
      0px 0px 10px 10px rgba(249, 249, 249, 0.099)
    `
  },

  trackSkillSection: {
    display: "flex",
    alignItems: "center",
    width: "max-content",
    flexShrink: 0,
    animation: "$scroll 30s linear infinite",

    "&:hover": {
      animationPlayState: "paused"
    }
  },

  trackGroup: {
    display: "flex",
    alignItems: "center",
    gap: "15px",
    flexShrink: 0,
    paddingRight: "15px"
  },

  trackSection: {
    flexShrink: 0,
    //backgroundColor: "rgb(90, 60, 110)",
    color: "white",
    padding: "12px 20px",
    borderRadius: "8px",
    whiteSpace: "nowrap",
    margin: 0,
    fontSize: "15px",
    fontWeight: 530
  },

  "@keyframes scroll": {
    from: {
      transform: "translateX(0)"
    },
    to: {
      transform: "translateX(-50%)"
    }
  }
});

export default function TrackSkillContainer() {
  const classes = useStyles();

  const loop = [0, 1];

  return (
    <div className={classes.trackSkillMainContainer}>
      <div className={classes.trackSkillContainer}>
        <div className={classes.trackSkillSection}>
          {loop.map((group) => {
            return (
              <div className={classes.trackGroup} key={group}>
                {Languages.map((language, ind) => {
                  console.log("language", ind, language);

                  return (
                    <p
                      key={`${group}-${language}`}
                      className={classes.trackSection}
                    >
                      {language}
                    </p>
                  );
                })}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
