import { useEffect, useState } from "react";

/* ===================== MY FIRST APP ===================== */

function MyFirstApp() {
  const [bg, setBg] = useState("white");

  useEffect(() => {
    document.body.style.backgroundColor = bg;
  }, [bg]);

  function clicked() {
    setBg(prev => (prev === "yellow" ? "magenta" : "yellow"));
  }

  return (
    <div>
      <button onClick={clicked}>
        Click me to change bg
      </button>
    </div>
  );
}

/* ===================== TIMER ===================== */

function Timer() {
  const [count, setCount] = useState(30);

  useEffect(() => {
    const timerId = setInterval(() => {
      setCount(prev => {
        if (prev === 0) {
          clearInterval(timerId);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timerId);
  }, []);

  return (
    <div>
      <h1>Timer: {count}</h1>
      <input
        type="range"
        value={count}
        max={30}
        min={0}
        onChange={(e) => setCount(Number(e.target.value))}
      />
    </div>
  );
}

/* ===================== IMAGES ===================== */

function RenderImages() {
  const images = [
    "https://miro.medium.com/v2/resize:fit:1400/1*SF84OJ1rv_B6qfIwdVz7HA.jpeg",
    "https://miro.medium.com/v2/resize:fit:1400/0*vjNb49W4vkNLd8uv",
    "https://miro.medium.com/v2/resize:fit:1200/1*LaDCip1eNuv_y8v4pyKDow.png"
  ];

  return (
    <div>
      {images.map((img, index) => (
        <img
          key={index}
          src={img}
          alt={`img_${index}`}
          width="200"
          style={{ margin: "10px" }}
        />
      ))}
    </div>
  );
}

/* ===================== PROFILE CARD ===================== */

function ProfileCards({ name, role, age }) {
  return (
    <div style={{ border: "1px solid black", padding: "10px", marginTop: "10px" }}>
      <h2>Name: {name}</h2>
      <p>Role: {role}</p>
      <p>Age: {age}</p>
    </div>
  );
}

/* ===================== MAIN APP ===================== */

function App() {
  return (
    <div>
      <h1>React Full Practice App</h1>
      
      <MyFirstApp />
      <Timer />
      <RenderImages />

      <ProfileCards name="Haseeb" role="Developer" age={21} />
    </div>
  );
}

export default App;   