function Pagination({
  page,
  nombrePages,
  onChangerPage
}) {
  return (
    <div>
      <button
        onClick={() => onChangerPage(page - 1)}
        disabled={page === 1}
      >
        Précédent
      </button>

      <span>
        Page {page} sur {nombrePages}
      </span>

      <button
        onClick={() => onChangerPage(page + 1)}
        disabled={page === nombrePages}
      >
        Suivant
      </button>
    </div>
  );
}

export default Pagination;