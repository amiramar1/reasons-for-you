import { useEffect, useState } from "react";

export default function Typewriter({ text, speed = 35 }) {
  const [displayed, setDisplayed] = useState("");

  useEffect(() => {
    setDisplayed("");

    let index = 0;

    const interval = setInterval(() => {
      if (index < text.length) {
        setDisplayed((previous) => previous + text[index]);
        index++;
      } else {
        clearInterval(interval);
      }
    }, speed);

    return () => clearInterval(interval);
  }, [text, speed]);

  return (
    <span>
      {displayed}
      <span className="cursor">|</span>
    </span>
  );
}