import { useAppSelector } from '../../../shared/lib/storeHooks'

export function SearchFoundation() {
  const { destination, query } = useAppSelector((state) => state.search)

  return (
    <main className="foundation">
      <section className="foundation__panel">
        <span className="foundation__eyebrow">Architecture Foundation</span>
        <h1 className="foundation__title">Tour Search Foundation</h1>
        <p className="foundation__description">
          This commit keeps only the minimum architecture required before Task 1: app routing, Redux
          store setup, saga middleware wiring, and typed API wrappers for countries and geo search.
        </p>

        <div className="foundation__store">
          <span className="foundation__label">Store snapshot</span>
          <span className="foundation__value">query: {query || '(empty)'}</span>
          <span className="foundation__value">
            destination: {destination?.name ? destination.name : '(not selected)'}
          </span>
        </div>

        <ul className="foundation__list">
          <li>Next commit will implement destination input, dropdown, and submit behavior.</li>
          <li>No details page or offers model is added yet to avoid premature abstractions.</li>
          <li>API contracts remain unchanged and the mock API file is not modified.</li>
        </ul>
      </section>
    </main>
  )
}