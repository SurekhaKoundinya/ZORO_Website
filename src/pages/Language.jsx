import { useState } from "react";
import "./Language.css";

const languages = [
  { code: "en", name: "English", flag: "🇺🇸" },
  { code: "hi", name: "Hindi", flag: "🇮🇳" },
  { code: "te", name: "Telugu", flag: "🇮🇳" },
  { code: "ta", name: "Tamil", flag: "🇮🇳" },
  { code: "es", name: "Spanish", flag: "🇪🇸" },
  { code: "fr", name: "French", flag: "🇫🇷" },
  { code: "de", name: "German", flag: "🇩🇪" },
  { code: "ja", name: "Japanese", flag: "🇯🇵" },
];

export default function Language() {
  const [selected, setSelected] = useState("en");
  const [search, setSearch] = useState("");

  const filtered = languages.filter((lang) =>
    lang.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="language-page">
      <div className="language-card">
        <h1>🌐 Language Settings</h1>
        <p>Select your preferred language</p>

        <input
          type="text"
          className="search-box"
          placeholder="Search language..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <div className="language-grid">
          {filtered.map((lang) => (
            <div
              key={lang.code}
              className={`language-item ${
                selected === lang.code ? "active" : ""
              }`}
              onClick={() => setSelected(lang.code)}
            >
              <span>{lang.flag}</span>
              <span>{lang.name}</span>
            </div>
          ))}
        </div>

        <button className="save-btn">
          Save Changes
        </button>
      </div>
    </div>
  );
}