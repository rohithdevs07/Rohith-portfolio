// Shared heading for every section: a code-comment kicker above the title.
export default function SectionHeader({ id, comment, title }) {
  return (
    <header className="section-header">
      <p className="section-header__comment">
        <span className="tok tok-comment">// {comment}</span>
      </p>
      <h2 id={id} className="section-header__title">
        {title}
      </h2>
    </header>
  )
}
