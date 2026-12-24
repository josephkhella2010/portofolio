import { useState } from "react";
import styles from "../home.module.css";
import { useText } from "../../../utils/translationUtils";

export default function SkillSection() {
  const [skills, setSkills] = useState<string>("skill");
  const GetText = useText();

  function handleSkill(val: string) {
    setSkills(val);
  }

  return (
    <div className={styles.skillWrapper} id="skill">
      <div className={styles.skillFirstSection}>
        <ul>
          <li onClick={() => handleSkill("skill")}>
            {GetText("home/skillSection/listOne")}
          </li>
          <li onClick={() => handleSkill("education")}>
            {GetText("home/skillSection/listTwo")}
          </li>
          <li onClick={() => handleSkill("experience")}>
            {GetText("home/skillSection/listThree")}
          </li>
        </ul>
      </div>

      {skills === "skill" && (
        <div className={styles.skillContent}>
          <div className={styles.skillContentText}>
            <h3>{GetText("home/skillSection/headerOne")}</h3>
            <p>{GetText("home/skillSection/paragraphOne")}</p>
            <h3>{GetText("home/skillSection/headerTwo")}</h3>
            <p>{GetText("home/skillSection/paragraphTwo")}</p>
            <h3>{GetText("home/skillSection/headerThree")}</h3>
            <p>{GetText("home/skillSection/paragraphThree")}</p>
            <h3>{GetText("home/skillSection/headerFour")}</h3>
            <div>
              <h5>Frontend Development</h5>
              <p>
                HTML5, CSS3, SCSS, Bootstrap, Tailwind CSS, JavaScript,
                TypeScript, React, Vue.js, Next.js
              </p>

              <h5>Backend Development</h5>
              <p>Node.js, Express.js, Python, Django, Flask, REST APIs</p>

              <h5>Database & ORM</h5>
              <p>MongoDB, SQLite, PostgreSQL, MySQL, Prisma</p>

              <h5>Cloud Development</h5>
              <p>
                {" "}
                AWS, IAM, Lambda, API Gateway, S3, EC2, CloudWatch, Serverless
                Architecture, Cloud Deployment, Cloud Security
              </p>

              <h5>DevOps & Security & Automation</h5>
              <p>
                Git, GitHub, Linux, Docker, CI/CD, GitHub Actions,
                Containerization, Automation, Deployment, Infrastructure as Code
              </p>
            </div>
            <h3>{GetText("home/skillSection/headerFive")}</h3>
            <p>VSCode, Git/GitHub, Figma,Trello</p>
          </div>
        </div>
      )}

      {skills === "education" && (
        <div className={styles.skillContent}>
          <h3>2026 - 2027</h3>
          <span>
            {" "}
            {GetText("home/skillSection/paragraphFourteen")} , Sundsgårdens
            folkhögskola
          </span>

          <h3>2026 - 2026</h3>
          <span> Cloud development (AWS ), NBI/Handelsakademin</span>

          <h3>2026 - 2026</h3>
          <span>
            {GetText("home/skillSection/paragraphThirteen")} ,
            NBI/Handelsakademin
          </span>

          <h3>2023 - 2025</h3>
          <p>
            {GetText("home/skillSection/paragraphFour")} ,{" "}
            <span>Nackademin</span>
          </p>
          <h3>2021-2023</h3>
          <p>SFI-SVA-SAS</p>
          <h3>2004-2008</h3>
          <p> {GetText("home/skillSection/paragraphFive")}</p>
        </div>
      )}

      {skills === "experience" && (
        <div className={styles.skillContent}>
          <h3>2025- {GetText("home/skillSection/headerSix")}</h3>
          <p>{GetText("home/skillSection/paragraphFreelancer")}</p>

          <h3>2023- {GetText("home/skillSection/headerSix")}</h3>
          <p>{GetText("home/skillSection/paragraphSeven")}</p>
          <h3>2022-2023</h3>
          <p>{GetText("home/skillSection/paragraphEight")}</p>
          <h3>2019-2022</h3>
          <p>{GetText("home/skillSection/paragraphNine")}</p>
          <h3>2015-2019</h3>
          <p>{GetText("home/skillSection/paragraphTen")}</p>
          <h3>2010-2015</h3>
          <p>{GetText("home/skillSection/paragraphEleven")}</p>
          <h3>2009-2010</h3>
          <p>{GetText("home/skillSection/paragraphTwelve")}</p>
        </div>
      )}
    </div>
  );
}
