import PropTypes from "prop-types";
import Light from "./Light.jsx";

const lights = [
  { color: "red", ariaLabel: "Червона лампа" },
  { color: "yellow", ariaLabel: "Жовта лампа" },
  { color: "green", ariaLabel: "Зелена лампа" },
];

const TrafficLights = ({
  currentSignal,
  orientation,
  isAutomatic,
  isReadOnly = false,
  onSelect,
}) => {
  return (
    <div
      className={`flex items-center justify-center gap-4 rounded-3xl bg-neutral p-5 shadow-inner ${
        orientation === "vertical" ? "flex-col" : "flex-row"
      }`}
      role="group"
      aria-label="Вибір сигналу світлофора"
    >
      {lights.map(({ color, ariaLabel }) => (
        <Light
          key={color}
          color={color}
          isActive={currentSignal === color}
          ariaLabel={ariaLabel}
          onSelect={onSelect}
          disabled={isAutomatic || isReadOnly}
        />
      ))}
    </div>
  );
};

TrafficLights.propTypes = {
  currentSignal: PropTypes.oneOf(["red", "yellow", "green"]).isRequired,
  orientation: PropTypes.oneOf(["vertical", "horizontal"]).isRequired,
  isAutomatic: PropTypes.bool.isRequired,
  isReadOnly: PropTypes.bool,
  onSelect: PropTypes.func.isRequired,
};

export default TrafficLights;
