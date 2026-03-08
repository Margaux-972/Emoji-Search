import { useState } from "react";
import data from "./assets/emoji.json";
import "./App.css";

function App() {
  const [search, setSearch] = useState("");
  const [currentHover, setCurrentHover] = useState(null);

  return (
    <>
      <main>
        <h1>😎 Emoji Search 😎</h1>
        <input
          type="text"
          placeholder="What emoji are you looking for ?"
          id="search"
          value={search}
          onChange={(event) => {
            setSearch(event.target.value);
          }}
        />
        <section>
          {data
            .filter((element) => element.keywords.includes(search))
            .slice(0, 20)
            .map((element, index) => {
              return (
                <div
                  key={index}
                  className="line"
                  onMouseEnter={() => {
                    setCurrentHover(index);
                  }}
                  onClick={() => navigator.clipboard.writeText(element.symbol)}
                >
                  <div className="left-side">
                    <p>
                      {element.symbol} {element.title}
                    </p>
                  </div>
                  {index === currentHover && <p>Click to copy</p>}
                </div>
              );
            })}
        </section>
      </main>
    </>
  );
}

export default App;
