import { useContext } from "react";
import { TrafficLightsContext } from "../context/TrafficLightsContext.js";
import TrafficLights from "../components/TrafficLights.jsx";

function ControlPage() {
  const {
    currentSignal, orientation, isAutomatic,
    handleLightSelect, handleOrientationToggle, startAutomatic, stopAutomatic,
    loadStatus, loadError, reloadTrafficLights,
    saveStatus, saveError, saveCurrentSignal,
  } = useContext(TrafficLightsContext);
  const signalLabels = {
    red: "Червоний",
    yellow: "Жовтий",
    green: "Зелений",
  };

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-2xl font-bold sm:text-3xl">
          Керування світлофором
        </h1>
        <p className="mt-2 text-base-content/70">
          Поточний сигнал: {signalLabels[currentSignal]}. Режим:{" "}
          {isAutomatic ? "автоматичний" : "ручний"}.
        </p>
      </header>
      <div className="grid gap-6 lg:grid-cols-2">
        <section
          className="card bg-base-100 shadow-sm"
          aria-labelledby="control-display-heading"
        >
          <div className="card-body items-center">
            <h2 id="control-display-heading" className="card-title self-start">
              Відображення світлофора
            </h2>
            <TrafficLights
              currentSignal={currentSignal}
              orientation={orientation}
              isAutomatic={isAutomatic}
              onSelect={handleLightSelect}
            />
            <div className="flex flex-wrap items-center justify-center gap-2">
              <p className="font-semibold" role="status">
                Поточний сигнал: {signalLabels[currentSignal]}
              </p>
              <span className="badge badge-success">Активний</span>
            </div>
          </div>
        </section>
        <section
          className="card bg-base-100 shadow-sm"
          aria-labelledby="control-actions-heading"
        >
          <div className="card-body">
            <h2 id="control-actions-heading" className="card-title">
              Дії
            </h2>
            <p className="text-base-content/70" role="status">
              Поточний режим: {isAutomatic ? "автоматичний" : "ручний"}
            </p>
            {isAutomatic && (
              <p className="text-sm text-base-content/70" role="status">
                Ручне керування недоступне під час автоматичного режиму.
              </p>
            )}
            {loadStatus === "loading" && (
              <div className="alert alert-info" role="status">
                <span
                  className="loading loading-spinner"
                  aria-hidden="true"
                />
                <span>Завантажуємо стан світлофора…</span>
              </div>
            )}
            {loadStatus === "error" && (
              <div className="alert alert-error" role="alert">
                <div>
                  <p>
                    Не вдалося завантажити збережений серверний стан. {loadError}
                  </p>
                  <button
                    type="button"
                    className="btn btn-outline mt-2"
                    onClick={reloadTrafficLights}
                  >
                    Повторити
                  </button>
                </div>
              </div>
            )}
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                className="btn btn-primary"
                onClick={startAutomatic}
                disabled={isAutomatic}
              >
                Запустити автоматичний режим
              </button>
              <button
                type="button"
                className="btn btn-error btn-outline"
                onClick={stopAutomatic}
                disabled={!isAutomatic}
              >
                Зупинити
              </button>
            </div>
            <button
              type="button"
              className="btn btn-outline self-start"
              onClick={handleOrientationToggle}
            >
              {orientation === "vertical"
                ? "Розташувати горизонтально"
                : "Розташувати вертикально"}
            </button>
            <div className="space-y-2 border-t border-base-300 pt-4">
              <button
                type="button"
                className="btn btn-outline"
                onClick={saveCurrentSignal}
                disabled={loadStatus !== "success" || saveStatus === "loading"}
                aria-busy={saveStatus === "loading"}
              >
                {saveStatus === "loading"
                  ? "Збереження…"
                  : "Зберегти поточний сигнал"}
              </button>
              {saveStatus === "success" && (
                <div className="alert alert-success" role="status">
                  Поточний сигнал збережено
                </div>
              )}
              {saveStatus === "error" && (
                <div className="alert alert-error" role="alert">
                  <div>
                    <p>Не вдалося зберегти поточний сигнал. {saveError}</p>
                    <button
                      type="button"
                      className="btn btn-outline mt-2"
                      onClick={saveCurrentSignal}
                    >
                      Повторити збереження
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

export default ControlPage;
