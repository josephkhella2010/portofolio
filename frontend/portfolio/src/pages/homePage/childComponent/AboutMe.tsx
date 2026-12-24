import { useEffect, useState } from "react";
import styles from "../home.module.css";
import { useLanguage } from "../../../context/LanguageContext";
import { useText } from "../../../utils/translationUtils";

export default function AboutUs() {
  const { language } = useLanguage();
  const word =
    language === "sv" ? "FullStuck Utvecklare" : "FullStuck Developer";
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const wordLength = word.length;
  const typingSpeed = 150;
  const GetText = useText();
  useEffect(() => {
    const handleTyping = () => {
      if (!isDeleting) {
        setDisplayedText(word.slice(0, currentWordIndex + 1));
        setCurrentWordIndex((prev) => prev + 1);

        if (currentWordIndex + 1 === wordLength) {
          setIsDeleting(true);
        }
      } else {
        setDisplayedText(word.slice(0, currentWordIndex - 1));
        setCurrentWordIndex((prev) => prev - 1);

        if (currentWordIndex - 1 === 0) {
          setIsDeleting(false);
        }
      }
    };

    const timeout = setTimeout(handleTyping, typingSpeed);
    return () => clearTimeout(timeout);
  }, [currentWordIndex, isDeleting, word, wordLength]);

  return (
    <div className={styles.mainContainer} id="aboutMe">
      <div className={styles.AboutUsText}>
        <h1>Joseph Khella</h1>
        <h2>{displayedText}</h2>

        <p>{GetText("home/aboutUs/paragraph")}</p>
      </div>
      <div className={styles.AboutUsimgSection}>
        <img src="/foto/profil.jpg" alt="About Us" />
      </div>
    </div>
  );
}
