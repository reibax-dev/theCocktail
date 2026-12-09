export default function Navbar({ page, onPageChange, textSize, onDecreaseText, onIncreaseText }) {
  return (
    <header className="site-header">
      <div className="site-header__inner">
        <button
          type="button"
          className="site-brand"
          aria-label="TheCocktails, ir al catálogo"
          onClick={() => onPageChange('catalog')}
        >
          <img src={`${import.meta.env.BASE_URL}favicon.svg`} alt="" width="32" height="32" />
          <span>TheCocktails</span>
        </button>

        <div className="site-header__actions">
          <nav className="app-nav" aria-label="Navegación principal">
            <button
              type="button"
              aria-current={page === 'catalog' ? 'page' : undefined}
              onClick={() => onPageChange('catalog')}
            >
              Catálogo
            </button>

            <button
              type="button"
              aria-current={page === 'favorites' ? 'page' : undefined}
              onClick={() => onPageChange('favorites')}
            >
              Favoritos
            </button>
          </nav>

          <div className="text-size-controls" role="group" aria-label="Tamaño del texto">
            <button
              type="button"
              aria-label="Reducir tamaño del texto"
              aria-disabled={!onDecreaseText}
              onClick={onDecreaseText}
            >
              Aa−
            </button>
            <button
              type="button"
              aria-label="Aumentar tamaño del texto"
              aria-disabled={!onIncreaseText}
              onClick={onIncreaseText}
            >
              Aa+
            </button>
            <output className="visually-hidden">Tamaño del texto: {textSize} %</output>
          </div>
        </div>
      </div>
    </header>
  )
}
