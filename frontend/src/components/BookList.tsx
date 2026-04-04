import { useEffect, useRef, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Tooltip } from 'bootstrap';
import type { Book, BooksResponse } from '../types/Book';
import { useCart } from '../context/CartContext';
import BookCategoryFilter from './BookCategoryFilter';
import CartSummary from './CartSummary';

const API_URL = 'https://mission13harris-fbhgcqarcrc9brhp.canadacentral-01.azurewebsites.net/api/books';

function BookList() {
  const [books, setBooks] = useState<Book[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [pageSize, setPageSize] = useState(5);
  const [totalItems, setTotalItems] = useState(0);
  const [sortByTitle, setSortByTitle] = useState(false);
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);

  const { addToCart } = useCart();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const tableRef = useRef<HTMLTableElement>(null);

  // Restore page from URL when returning from cart
  useEffect(() => {
    const page = searchParams.get('page');
    if (page) {
      setCurrentPage(Number(page));
    }
  }, []);

  // Initialize Bootstrap tooltips whenever books change, and clean up on unmount
  useEffect(() => {
    const tooltips: Tooltip[] = [];
    if (tableRef.current) {
      const tooltipElements = tableRef.current.querySelectorAll(
        '[data-bs-toggle="tooltip"]'
      );
      tooltipElements.forEach((el) => {
        tooltips.push(new Tooltip(el));
      });
    }
    return () => {
      tooltips.forEach((t) => t.dispose());
    };
  }, [books]);

  useEffect(() => {
    fetchBooks();
  }, [currentPage, pageSize, sortByTitle, selectedCategories]);

  const fetchBooks = async () => {
    const sortParam = sortByTitle ? '&sortBy=title' : '';
    const categoryParam =
      selectedCategories.length > 0
        ? `&categories=${selectedCategories.join(',')}`
        : '';
    const response = await fetch(
      `${API_URL}?pageSize=${pageSize}&pageNum=${currentPage}${sortParam}${categoryParam}`
    );
    const data: BooksResponse = await response.json();
    setBooks(data.books);
    setTotalPages(data.totalPages);
    setTotalItems(data.totalItems);
  };

  const handlePageSizeChange = (newSize: number) => {
    setPageSize(newSize);
    setCurrentPage(1);
  };

  const handleCategoryChange = (categories: string[]) => {
    setSelectedCategories(categories);
    setCurrentPage(1);
  };

  const handleAddToCart = (book: Book) => {
    // Hide all tooltips before navigating so they don't linger
    if (tableRef.current) {
      tableRef.current.querySelectorAll('[data-bs-toggle="tooltip"]').forEach((el) => {
        Tooltip.getInstance(el)?.hide();
      });
    }
    addToCart(book);
    navigate(`/cart?returnPage=${currentPage}`);
  };

  return (
    <div className="container mt-4">
      <h1 className="text-center mb-4">Hilton's Bookstore</h1>

      <div className="row">
        {/* Category Filter Sidebar */}
        <div className="col-md-3">
          <BookCategoryFilter
            selectedCategories={selectedCategories}
            setSelectedCategories={handleCategoryChange}
          />
          <CartSummary />
        </div>

        {/* Book List Main Content */}
        <div className="col-md-9">
          <div className="d-flex justify-content-between align-items-center mb-3">
            <div>
              <label className="me-2">Results per page:</label>
              {[5, 10, 15].map((size) => (
                <button
                  key={size}
                  className={`btn btn-sm me-1 ${pageSize === size ? 'btn-primary' : 'btn-outline-primary'}`}
                  onClick={() => handlePageSizeChange(size)}
                >
                  {size}
                </button>
              ))}
            </div>
            <div>
              <button
                className={`btn btn-sm ${sortByTitle ? 'btn-success' : 'btn-outline-secondary'}`}
                onClick={() => {
                  setSortByTitle(!sortByTitle);
                  setCurrentPage(1);
                }}
              >
                {sortByTitle ? 'Sorting by Title' : 'Sort by Title'}
              </button>
            </div>
          </div>

          <table className="table table-striped table-hover" ref={tableRef}>
            <thead className="table-dark">
              <tr>
                <th>Title</th>
                <th>Author</th>
                <th>Publisher</th>
                <th>ISBN</th>
                <th>Classification</th>
                <th>Category</th>
                <th>Pages</th>
                <th>Price</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {books.map((book) => (
                <tr key={book.bookID}>
                  <td>{book.title}</td>
                  <td>{book.author}</td>
                  <td>{book.publisher}</td>
                  <td>{book.isbn}</td>
                  <td>{book.classification}</td>
                  <td>{book.category}</td>
                  <td>{book.pageCount}</td>
                  <td>${book.price.toFixed(2)}</td>
                  <td>
                    <button
                      className="btn btn-sm btn-outline-success"
                      data-bs-toggle="tooltip"
                      data-bs-placement="top"
                      title={`Add "${book.title}" to your cart`}
                      onClick={() => handleAddToCart(book)}
                    >
                      Add to Cart
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="d-flex justify-content-between align-items-center">
            <span className="text-muted">
              Showing page {currentPage} of {totalPages} ({totalItems} total
              books)
            </span>
            <nav>
              <ul className="pagination mb-0">
                <li
                  className={`page-item ${currentPage === 1 ? 'disabled' : ''}`}
                >
                  <button
                    className="page-link"
                    onClick={() => setCurrentPage(currentPage - 1)}
                  >
                    Previous
                  </button>
                </li>
                {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                  (page) => (
                    <li
                      key={page}
                      className={`page-item ${currentPage === page ? 'active' : ''}`}
                    >
                      <button
                        className="page-link"
                        onClick={() => setCurrentPage(page)}
                      >
                        {page}
                      </button>
                    </li>
                  )
                )}
                <li
                  className={`page-item ${currentPage === totalPages ? 'disabled' : ''}`}
                >
                  <button
                    className="page-link"
                    onClick={() => setCurrentPage(currentPage + 1)}
                  >
                    Next
                  </button>
                </li>
              </ul>
            </nav>
          </div>
        </div>
      </div>
    </div>
  );
}

export default BookList;
