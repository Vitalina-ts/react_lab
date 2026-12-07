import PropTypes from "prop-types";

function F1TrafficLight({ f1Signal }) {
  const isStart = f1Signal === "start";

  return (
    <div className="flex flex-col items-center gap-3">
      <div className="rounded-3xl bg-neutral p-5" aria-hidden="true">
        <div
          className={`h-14 w-14 rounded-full border-2 border-white/40 ${
            isStart ? "bg-green-500" : "bg-red-500"
          }`}
        />
      </div>
      <p className="font-semibold" role="status">
        {isStart ? "Старт" : "Стоп"}
      </p>
    </div>
  );
}

F1TrafficLight.propTypes = {
  f1Signal: PropTypes.oneOf(["stop", "start"]).isRequired,
};

export default F1TrafficLight;
