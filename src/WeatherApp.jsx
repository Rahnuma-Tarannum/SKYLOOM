import { useEffect, useState } from "react";
import InfoBox from "./InfoBox";
import SearchBox from "./SearchBox";
import video from "./backgroundVideo.mp4";
import "./WeatherApp.css";

export default function WeatherApp() {
  const [weatherInfo, setWeatherInfo] = useState({
    city: "Darsana",
    feelsLike: 39.24,
    humidity: 63,
    temp: 32.48,
    tempMax: 32.48,
    tempMin: 32.48,
    weather: "overcast clouds",
  });

  const updateInfo = (newInfo) => setWeatherInfo(newInfo);

  // (optional) respect prefers-reduced-motion users
  const [reduceMotion, setReduceMotion] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduceMotion(mq.matches);
    const handler = (e) => setReduceMotion(e.matches);
    mq.addEventListener?.("change", handler);
    return () => mq.removeEventListener?.("change", handler);
  }, []);

  return (
    <div className="app-root">
      {!reduceMotion && (
        <video
          className="bg-video"
          autoPlay
          loop
          muted
          playsInline
          poster="/poster.jpg" // optional: add a poster file in public/
        >
          <source src={video} type="video/mp4" />
        </video>
      )}
      <div className="bg-scrim" />

      <header className="topbar">
        <h1 className="brand">SKYLOOM</h1>
      </header>

      <main className="content">
        <div className="stack">
          <SearchBox updateInfo={updateInfo} />
          <InfoBox info={weatherInfo} />
        </div>
      </main>


    </div>
  );
}



