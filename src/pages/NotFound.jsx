import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <article className="article">
      <div className="not-found">
        <h1 className="article__title">Страница не найдена</h1>
        <p className="article__paragraph">
          <Link to="/" className="not-found__link">
            На главную
          </Link>
        </p>
      </div>
    </article>
  )
}
