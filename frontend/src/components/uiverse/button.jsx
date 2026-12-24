import { useEffect, useState } from "react";
import { MdOutlineDarkMode, MdOutlineLightMode } from "react-icons/md";

/** Light / dark theme toggle, remembered in localStorage */
const Switch = () => {
  const [mood, setMood] = useState(() => localStorage.getItem("mood") || "light");
  const isDark = mood === "dark";

  useEffect(() => {
    localStorage.setItem("mood", mood);
    document.documentElement.classList.toggle("dark", mood === "dark");
  }, [mood]);

  const label = isDark ? "Switch to light mode" : "Switch to dark mode";

  return (
    <button
      type="button"
      className="icon-nav-link"
      onClick={() => setMood(isDark ? "light" : "dark")}
      title={label}
      aria-label={label}
    >
      {isDark ? <MdOutlineLightMode /> : <MdOutlineDarkMode />}
    </button>
  );
};

export default Switch;
