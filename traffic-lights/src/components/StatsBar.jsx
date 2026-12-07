import PropTypes from "prop-types";

const signalLabels = {
  red: "Червоний",
  yellow: "Жовтий",
  green: "Зелений",
};

function StatsBar({
  clicks,
  totalClicks,
  currentSignal,
  orientation,
  isAutomatic,
}) {
  return (
    <div className="w-full">
      <dl
        className="stats stats-vertical w-full bg-base-100 shadow lg:stats-horizontal"
        aria-live="polite"
        aria-atomic="true"
      >
        {Object.entries(signalLabels).map(([color, label]) => (
          <div className="stat min-w-0 flex-1" key={color}>
            <dt className="stat-title whitespace-normal break-words">{label}</dt>
            <dd className="stat-value text-2xl">{clicks[color]}</dd>
          </div>
        ))}
        <div className="stat min-w-0 flex-1">
          <dt className="stat-title whitespace-normal break-words">Усього</dt>
          <dd className="stat-value text-2xl">{totalClicks}</dd>
        </div>
        <div className="stat min-w-0 flex-1">
          <dt className="stat-title whitespace-normal break-words">
            Активний сигнал
          </dt>
          <dd className="stat-value whitespace-normal break-words text-xl">
            {signalLabels[currentSignal]}
          </dd>
        </div>
      </dl>
      <div className="mt-4 flex flex-wrap gap-2">
        <span className="badge badge-outline">
          Орієнтація:{" "}
          {orientation === "vertical" ? "вертикальна" : "горизонтальна"}
        </span>
        <span className="badge badge-outline">
          Режим: {isAutomatic ? "автоматичний" : "ручний"}
        </span>
      </div>
    </div>
  );
}

StatsBar.propTypes = {
  clicks: PropTypes.shape({
    red: PropTypes.number.isRequired,
    yellow: PropTypes.number.isRequired,
    green: PropTypes.number.isRequired,
  }).isRequired,
  totalClicks: PropTypes.number.isRequired,
  currentSignal: PropTypes.oneOf(["red", "yellow", "green"]).isRequired,
  orientation: PropTypes.oneOf(["vertical", "horizontal"]).isRequired,
  isAutomatic: PropTypes.bool.isRequired,
};

export default StatsBar;
