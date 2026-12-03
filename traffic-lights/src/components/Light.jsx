import PropTypes from "prop-types";

const LIGHT_STYLES = {
  red: {
    active: "bg-red-500 shadow-lg shadow-red-500/40",
    inactive: "bg-red-950/30",
  },
  yellow: {
    active: "bg-yellow-400 shadow-lg shadow-yellow-400/40",
    inactive: "bg-yellow-950/30",
  },
  green: {
    active: "bg-green-500 shadow-lg shadow-green-500/40",
    inactive: "bg-green-950/30",
  },
};

const Light = ({ color, isActive, onSelect, ariaLabel, disabled }) => {
  return (
    <button
      type="button"
      className={`h-14 w-14 shrink-0 rounded-full border-2 border-white/40 transition hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white motion-reduce:transition-none ${
        LIGHT_STYLES[color][isActive ? "active" : "inactive"]
      }`}
      onClick={() => onSelect(color)}
      aria-label={ariaLabel}
      aria-pressed={isActive}
      disabled={disabled}
    />
  );
};

Light.propTypes = {
  color: PropTypes.oneOf(["red", "yellow", "green"]).isRequired,
  isActive: PropTypes.bool.isRequired,
  disabled: PropTypes.bool.isRequired,
  onSelect: PropTypes.func.isRequired,
  ariaLabel: PropTypes.string.isRequired,
};

export default Light;
