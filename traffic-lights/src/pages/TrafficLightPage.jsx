import { useContext } from "react";
import { Link } from "react-router";
import { TrafficLightsContext } from "../context/TrafficLightsContext.js";
import TrafficLights from "../components/TrafficLights.jsx";

function TrafficLightPage() {
  const {
    currentSignal, orientation, isAutomatic, handleLightSelect,
    loadStatus, loadError, reloadTrafficLights,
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
          Інтерактивний світлофор
        </h1>
        <p className="mt-2 text-base-content/70">
          Переглядайте поточний сигнал і режим роботи світлофора.
        </p>
      </header>
      <div className="grid gap-6 lg:grid-cols-2">
        <section
          className="card bg-base-100 shadow-sm"
          aria-labelledby="public-display-heading"
        >
          <div className="card-body items-center">
            <h2 id="public-display-heading" className="card-title self-start">
              Відображення світлофора
            </h2>
            <TrafficLights
              currentSignal={currentSignal}
              orientation={orientation}
              isAutomatic={isAutomatic}
              isReadOnly
              onSelect={handleLightSelect}
            />
            <div className="flex flex-wrap items-center justify-center gap-2">
              <p className="font-semibold" role="status">
                Поточний сигнал: {signalLabels[currentSignal]}
              </p>
              <span className="badge badge-success">Активний</span>
            </div>
            <div className="flex flex-wrap justify-center gap-2">
              <span className="badge badge-outline">
                Режим: {isAutomatic ? "автоматичний" : "ручний"}
              </span>
              <span className="badge badge-outline">
                Орієнтація:{" "}
                {orientation === "vertical" ? "вертикальна" : "горизонтальна"}
              </span>
            </div>
          </div>
        </section>
        <section
          className="card bg-base-100 shadow-sm"
          aria-labelledby="public-status-heading"
        >
          <div className="card-body">
            <h2 id="public-status-heading" className="card-title">
              Стан збережених даних
            </h2>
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
            {loadStatus === "success" && (
              <div className="alert alert-success" role="status">
                Стан світлофора завантажено.
              </div>
            )}
            <p className="text-base-content/70">
              Увійдіть, щоб керувати світлофором.
            </p>
            <Link className="btn btn-primary self-start" to="/login">
              Увійти
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}

export default TrafficLightPage;
