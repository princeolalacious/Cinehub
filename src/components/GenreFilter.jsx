// The row of genre chips. "selectedGenre" is null when "All Genres" is active.
function GenreFilter({ genres, selectedGenre, onSelectGenre }) {
  const chipBase = 'shrink-0 rounded-xl px-4 py-2.5 text-xs'
  const active = 'bg-gold font-bold text-gold-dark'
  const inactive = 'bg-surface-2 font-medium text-muted hover:text-ink'

  return (
    <section className="flex items-center gap-2.5 overflow-x-auto px-2 py-3">
      <button
        onClick={() => onSelectGenre(null)}
        aria-pressed={selectedGenre === null}
        className={`${chipBase} ${selectedGenre === null ? active : inactive}`}
      >
        All Genres
      </button>

      {genres.slice(0, 7).map((genre) => (
        <button
          key={genre.id}
          onClick={() => onSelectGenre(genre.id)}
          aria-pressed={selectedGenre === genre.id}
          className={`${chipBase} ${selectedGenre === genre.id ? active : inactive}`}
        >
          {genre.name}
        </button>
      ))}
    </section>
  )
}

export default GenreFilter
