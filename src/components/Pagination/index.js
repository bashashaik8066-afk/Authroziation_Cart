import './index.css'

const Pagination = ({ page, setPage, hasMore }) => {
  return (
    <div className="pagination">
      <button
        disabled={page === 1}
        onClick={() => setPage(prev => prev - 1)}
      >
        ⬅ Prev
      </button>

      <span className="page">Page {page}</span>

      <button
        disabled={!hasMore}
        onClick={() => setPage(prev => prev + 1)}
      >
        Next ➡
      </button>
    </div>
  )
}

export default Pagination