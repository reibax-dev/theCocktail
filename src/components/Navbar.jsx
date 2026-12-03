export default function Navbar({ page, onPageChange }) {
  return (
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
  )
}