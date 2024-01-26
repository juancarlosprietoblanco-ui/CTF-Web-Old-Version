import React, { useState, useEffect } from "react";
import { ConsoleContainer, ConsoleUnderscoreStyled } from "./styled";

const TextAnimation = (props: {
  words: string[];
  colors: string[];
  id: string;
}) => {
  const { words, colors, id } = props;
  const [letterCount, setLetterCount] = useState(0);
  const [currentWord, setCurrentWord] = useState(words[0]);
  const [currentColor, setCurrentColor] = useState(colors[0]);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      if (letterCount === currentWord.length) {
        // Word is fully displayed
        setTimeout(() => {
          setLetterCount(0);
          setCurrentWord(
            words[(words.indexOf(currentWord) + 1) % words.length]
          );
        }, 2000);
      } else {
        // Displaying letters
        setLetterCount((count) => count + 1);
      }
    }, 30);

    const underscoreInterval = setInterval(() => {
      const con = document.getElementById(id);
      if (con) {
        if (visible) {
          con.className = "console-underscore hidden";
        } else {
          con.className = "console-underscore";
        }
        setVisible((prevVisible) => !prevVisible);
      }
    }, 2000);

    return () => {
      clearInterval(interval);
      clearInterval(underscoreInterval);
    };
  }, [letterCount, currentWord, words, colors, currentColor, id, visible]);

  return (
    <ConsoleContainer id={id} style={{ color: currentColor }}>
      {currentWord.substring(0, letterCount)}
      <ConsoleUnderscoreStyled className="console-underscore" />
    </ConsoleContainer>
  );
};

export default TextAnimation;
