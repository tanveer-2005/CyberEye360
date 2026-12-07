const Pagination = ({
    currentPage,
    totalPages,
    setCurrentPage,
    totalItems,
    itemsPerPage
}) => {

    const start = totalItems === 0
        ? 0
        : (currentPage - 1) * itemsPerPage + 1;

    const end = Math.min(
        currentPage * itemsPerPage,
        totalItems
    );

    return (
        <div className="admin-pagination">

            <p>
                Showing {start} to {end} of {totalItems} records
            </p>

            <div className="admin-pagination-buttons">

                <button
                    type="button"
                    disabled={currentPage <= 1}
                    onClick={() => setCurrentPage(currentPage - 1)}
                    aria-label="Previous page"
                >
                    <i className="fa-solid fa-chevron-left"></i>
                </button>

                {Array.from(
                    { length: totalPages },
                    (_, index) => index + 1
                ).map((page) => (

                    <button
                        type="button"
                        key={page}
                        className={
                            currentPage === page ? "active" : ""
                        }
                        aria-current={
                            currentPage === page ? "page" : undefined
                        }
                        onClick={() => setCurrentPage(page)}
                    >
                        {page}
                    </button>

                ))}

                <button
                    type="button"
                    disabled={currentPage >= totalPages}
                    onClick={() => setCurrentPage(currentPage + 1)}
                    aria-label="Next page"
                >
                    <i className="fa-solid fa-chevron-right"></i>
                </button>

            </div>

        </div>
    );
};

export default Pagination;