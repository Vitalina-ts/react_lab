import { useContext } from "react";
import F1TrafficLight from "../components/F1TrafficLight.jsx";
import TrafficLights from "../components/TrafficLights.jsx";
import { TrafficLightsContext } from "../context/TrafficLightsContext.js";

const signalLabels = {
  red: "Червоний",
  yellow: "Жовтий",
  green: "Зелений",
};

function F1TrafficLightPage() {
  const {
    currentSignal, orientation, isAutomatic, handleLightSelect,
    f1Signal, isF1Blocked, toggleF1Signal,
  } = useContext(TrafficLightsContext);

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold sm:text-3xl">Світлофор F1</h1>
      <div className="grid gap-6 md:grid-cols-2">
        <section className="card bg-base-100 shadow-sm">
          <div className="card-body items-center">
            <h2 className="card-title">Автомобільний світлофор</h2>
            <TrafficLights
              currentSignal={currentSignal}
              orientation={orientation}
              isAutomatic={isAutomatic}
              isReadOnly
              onSelect={handleLightSelect}
            />
            <p className="font-semibold" role="status">
              Поточний сигнал: {signalLabels[currentSignal]}
            </p>
          </div>
        </section>
        <section className="card bg-base-100 shadow-sm">
          <div className="card-body items-center">
            <h2 className="card-title">Сигнал F1</h2>
            <F1TrafficLight f1Signal={f1Signal} />
            <button
              type="button"
              className="btn btn-primary"
              onClick={toggleF1Signal}
              disabled={isF1Blocked}
            >
              Перемкнути світлофор F1
            </button>
            {isF1Blocked && (
              <p className="text-center" role="status">
                Не можна змінювати, коли автомобільний світлофор зелений
              </p>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}

export default F1TrafficLightPage;
