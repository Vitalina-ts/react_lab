import { Link } from "react-router";

function NotFoundPage() {
  return (
    <section className="card bg-base-100 shadow-sm">
      <div className="card-body items-start">
        <h1 className="card-title text-2xl sm:text-3xl">
          404 — Сторінку не знайдено
        </h1>
        <p>Такої адреси немає.</p>
        <Link className="btn btn-outline mt-2" to="/">
          На головну
        </Link>
      </div>
    </section>
  );
}

export default NotFoundPage;
