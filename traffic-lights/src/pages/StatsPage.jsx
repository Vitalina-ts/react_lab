import { useContext } from "react";
import { TrafficLightsContext } from "../context/TrafficLightsContext.js";
import StatsBar from "../components/StatsBar.jsx";

function StatsPage() {
  const { clicks, totalClicks, currentSignal, orientation, isAutomatic } =
    useContext(TrafficLightsContext);

  return (
    <section
      className="card bg-base-100 shadow-sm"
      aria-labelledby="stats-heading"
    >
      <div className="card-body">
        <h1 id="stats-heading" className="card-title text-2xl sm:text-3xl">
          Статистика світлофора
        </h1>
        <StatsBar
          clicks={clicks}
          totalClicks={totalClicks}
          currentSignal={currentSignal}
          orientation={orientation}
          isAutomatic={isAutomatic}
        />
      </div>
    </section>
  );
}

export default StatsPage;
