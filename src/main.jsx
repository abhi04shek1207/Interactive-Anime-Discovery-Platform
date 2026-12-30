import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import { motion } from "framer-motion";
import {
  ShieldCheck,
  ShieldOff,
  ArrowRight,
  Search,
  Shuffle,
  Menu,
  X,
} from "lucide-react";
import { shows, questions, winner } from "./data";
import Scene from "./Scene";
import "./style.css";

function Quiz({ open }) {
  const [votes, set] = useState([]);
  const q = questions[votes.length];
  const pick = shows[winner(votes)];
  return (
    <section id="quiz" className="quiz">
      <small>
        {q ? "QUESTION 0" + (votes.length + 1) + " / 03" : "YOUR MATCH"}
      </small>
      <motion.div
        key={votes.length}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        {q ? (
          <>
            <h2>{q[0]}</h2>
            <div className="grid gap-3 md:grid-cols-3">
              {q.slice(1).map((a, i) => (
                <button key={a} onClick={() => set([...votes, i])}>
                  {a}
                </button>
              ))}
            </div>
          </>
        ) : (
          <>
            <h2 style={{ color: pick.color }}>{pick.name}</h2>
            <p>{pick.intro}</p>
            <button className="mt-4" onClick={() => open(pick.name)}>
              Meet the characters →
            </button>
          </>
        )}
        {votes.length > 0 && (
          <button className="mt-4 ml-2" onClick={() => set([])}>
            Restart quiz
          </button>
        )}
      </motion.div>
    </section>
  );
}
function App() {
  const [safe, toggle] = useState(() => {
    try {
      return localStorage.getItem("shield") !== "off";
    } catch {
      return true;
    }
  });
  const [menu, expand] = useState(false);
  const [query, search] = useState("");
  const [series, filter] = useState("All");
  const [category, select] = useState("All");
  const rows = ["Story", "World", "Fights", "Tone"];
  function open(name) {
    filter(name);
    search("");
    location.hash = "characters";
    document.getElementById("characters").scrollIntoView();
  }
  const cast = shows
    .flatMap((show) =>
      show.cast.map(([name, bio, secret]) => ({ show, name, bio, secret })),
    )
    .filter(
      ({ name, show }) =>
        (series === "All" || series === show.name) &&
        (name + " " + show.name)
          .toLowerCase()
          .includes(query.trim().toLowerCase()),
    );
  return (
    <>
      <header>
        <div className="wrap flex items-center justify-between h-17">
          <a href="#hero" className="font-black italic text-2xl">
            BIG <span>3</span>
          </a>
          <nav className={menu ? "expanded" : ""}>
            {["Anime", "Characters", "Compare", "Quiz"].map((n) => (
              <a
                key={n}
                href={"#" + (n === "Anime" ? "legends" : n.toLowerCase())}
                onClick={() => expand(false)}
              >
                {n}
              </a>
            ))}
          </nav>
          <button
            aria-pressed={safe}
            onClick={() => {
              toggle(!safe);
              try {
                localStorage.setItem("shield", safe ? "off" : "on");
              } catch {}
            }}
          >
            {safe ? <ShieldCheck size={17} /> : <ShieldOff size={17} />} Spoiler
            shield {safe ? "on" : "off"}
          </button>
          <button
            className="md:hidden"
            aria-label="Menu"
            aria-expanded={menu}
            onClick={() => expand(!menu)}
          >
            {menu ? <X /> : <Menu />}
          </button>
        </div>
      </header>
      <main className="wrap">
        <section id="hero" className="text-center">
          <small>ONE PIECE　 /　 NARUTO　 /　 BLEACH</small>
          <h1>
            THE BIG <span>3</span>
          </h1>
          <p>Three worlds. Which one will you explore first?</p>
          <div className="flex justify-center gap-3 mt-6">
            <a className="btn primary" href="#legends">
              Explore anime <ArrowRight size={17} />
            </a>
            <a className="btn" href="#quiz">
              <Shuffle size={16} />
              Find my match
            </a>
          </div>
        </section>
        <section id="legends" className="grid gap-5 md:grid-cols-3">
          {shows.map((s, i) => (
            <article
              key={s.name}
              style={{ "--accent": s.color }}
              className="flex flex-col"
            >
              <Scene id={i} />
              <div className="p-6 flex flex-col grow">
                <small>
                  {s.year} / {s.genre}
                </small>
                <h2>{s.name}</h2>
                <p className="grow">{s.intro}</p>
                <button
                  className="mt-5 self-start"
                  onClick={() => open(s.name)}
                >
                  Characters <ArrowRight size={16} />
                </button>
              </div>
            </article>
          ))}
        </section>
        <section id="characters">
          <small>01 / WHO’S WHO</small>
          <h2>Character explorer</h2>
          <div className="flex flex-wrap gap-2 mb-5">
            <label className="flex items-center gap-2 border border-gray-700 rounded-lg px-3 py-2">
              <Search size={17} />
              <input
                aria-label="Search characters"
                placeholder="Character or series"
                value={query}
                onChange={(e) => search(e.target.value)}
              />
            </label>
            {["All", ...shows.map((s) => s.name)].map((s) => (
              <button
                key={s}
                aria-pressed={series === s}
                onClick={() => filter(s)}
              >
                {s}
              </button>
            ))}
          </div>
          <div className="grid md:grid-cols-3 gap-4">
            {cast.map((c) => (
              <article
                key={c.name}
                className="p-5"
                style={{ "--accent": c.show.color }}
              >
                <small>{c.show.name}</small>
                <h3>{c.name}</h3>
                <p>{c.bio}</p>
                {!safe && (
                  <p className="mt-3">
                    <b>Spoiler · </b>
                    {c.secret}
                  </p>
                )}
              </article>
            ))}
          </div>
          {!cast.length && (
            <button
              onClick={() => {
                filter("All");
                search("");
              }}
            >
              No matches. Clear filters
            </button>
          )}
        </section>
        <section id="compare">
          <small>02 / SIDE BY SIDE</small>
          <h2>Compare the series</h2>
          <div className="flex flex-wrap gap-2 mb-4">
            {["All", ...rows].map((r) => (
              <button
                key={r}
                aria-pressed={category === r}
                onClick={() => select(r)}
              >
                {r}
              </button>
            ))}
          </div>
          <div className="overflow-x-auto">
            <table>
              <thead>
                <tr>
                  <th>Category</th>
                  {shows.map((s) => (
                    <th key={s.name} style={{ color: s.color }}>
                      {s.name}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rows.map(
                  (r, i) =>
                    (category === "All" || category === r) && (
                      <tr key={r}>
                        <th>{r}</th>
                        {shows.map((s) => (
                          <td key={s.name}>{s.traits[i]}</td>
                        ))}
                      </tr>
                    ),
                )}
              </tbody>
            </table>
          </div>
        </section>
        <Quiz open={open} />
      </main>
      <footer className="py-10 text-center text-sm text-gray-400">
        Built by Abhishek Bhardwaj · Unofficial fan project
      </footer>
    </>
  );
}
createRoot(document.getElementById("root")).render(<App />);
