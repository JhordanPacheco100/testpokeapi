interface Props {
  page: number
  total: number
  pageSize: number
  onPageChange: (page: number) => void
  onPageSizeChange: (size: number) => void
}

const Pagination = ({
  page,
  total,
  pageSize,
  onPageChange,
  onPageSizeChange
}: Props) => {
  const totalPages = Math.ceil(total / pageSize)

  const getPages = () => {
    const pages: (number | string)[] = []

    if (totalPages <= 7) {
      for (let i = 1; i <= totalPages; i++) pages.push(i)
    } else {
      pages.push(1)
      if (page > 4) pages.push('…')

      for (
        let i = Math.max(2, page - 1);
        i <= Math.min(totalPages - 1, page + 1);
        i++
      ) {
        pages.push(i)
      }

      if (page < totalPages - 3) pages.push('…')
      pages.push(totalPages)
    }

    return pages
  }

  return (
    <div className="container mt-5 mb-5">
      <div className="row align-items-center gy-3">
        {/*Page size */}
        <div className="col-12 col-md-3 text-center text-md-start">
          <select
            className="form-select w-auto d-inline"
            value={pageSize}
            onChange={e => onPageSizeChange(Number(e.target.value))}
          >
            {[6, 10, 20, 30].map(size => (
              <option key={size} value={size}>
                {size} por página
              </option>
            ))}
          </select>
        </div>

        {/*Pagination */}
        <div className="col-12 col-md-6">
          <nav className="d-flex justify-content-center overflow-auto">
            <ul className="pagination mb-0">
              {/*Anterior */}
              <li className={`page-item ${page === 1 ? 'disabled' : ''}`}>
                <button
                  className="page-link"
                  onClick={() => onPageChange(page - 1)}
                >
                  Anterior
                </button>
              </li>

              {getPages().map((p, i) => (
                <li
                  key={i}
                  className={`page-item ${
                    p === page ? 'active' : ''
                  } ${p === '…' ? 'disabled' : ''}`}
                >
                  <button
                    className="page-link"
                    onClick={() =>
                      typeof p === 'number' && onPageChange(p)
                    }
                  >
                    {p}
                  </button>
                </li>
              ))}

              {/*Siguiente */}
              <li
                className={`page-item ${
                  page === totalPages ? 'disabled' : ''
                }`}
              >
                <button
                  className="page-link"
                  onClick={() => onPageChange(page + 1)}
                >
                  Siguiente
                </button>
              </li>
            </ul>
          </nav>
        </div>

        {/*Jump to page*/}
        <div className="col-12 col-md-3 text-center text-md-end">
          <input
            type="number"
            min={1}
            max={totalPages}
            className="form-control w-auto d-inline"
            placeholder="Ir a página"
            onKeyDown={e => {
              if (e.key === 'Enter') {
                const value = Number(
                  (e.target as HTMLInputElement).value
                )
                if (value >= 1 && value <= totalPages) {
                  onPageChange(value)
                }
              }
            }}
          />
        </div>
      </div>
    </div>
  )
}

export default Pagination
