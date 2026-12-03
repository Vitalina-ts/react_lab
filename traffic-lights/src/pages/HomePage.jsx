import { Link } from "react-router";

function HomePage() {
  return (
    <section className="card bg-base-100 shadow-sm">
      <div className="card-body items-start">
        <h1 className="card-title text-2xl sm:text-3xl">Світлофор</h1>
        <p>
          Обирайте сигнал вручну або запускайте автоматичне перемикання кожні
          дві секунди.
        </p>
        <p>
          На сторінці статистики можна переглянути ручні натискання та поточний
          стан.
        </p>
        <Link className="btn btn-primary mt-2" to="/traffic-light">
          Перейти до світлофора
        </Link>
      </div>
    </section>
  );
}

export default HomePage;
