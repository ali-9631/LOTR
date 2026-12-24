import {
  books,
  addBook,
  removeBookById,
  markAsRead,
  getUnreadBooks,
  getBooksByGenre,
  getBooksByAuthor,
  searchBooksByTitle,
  getTotalBooks,
  getReadBooksCount,
  getUnreadBooksCount
} from './readingList.js';

// Display reading list summary
function displaySummary() {
  document.querySelector('#totalBooks').textContent =
    getTotalBooks();

  document.querySelector('#readBooks').textContent =
    getReadBooksCount();

  document.querySelector('#unreadBooks').textContent =
    getUnreadBooksCount();
}

// Display books
function displayBooks(list = books) {
  const bookList = document.querySelector('#bookList');

  bookList.replaceChildren();

  document.querySelector('#bookCount').textContent =
    `Showing ${list.length} books`;

  for (const book of list) {
    const row = document.createElement('tr');

    const values = [
      book.id,
      book.title,
      book.author,
      book.genre,
      book.read ? 'Read' : 'Unread'
    ];

for (const value of values) {
  const cell = document.createElement('td');
  cell.textContent = value;

  // Style book titles
  if (value === book.title) {
    cell.classList.add('book-title');
  }

  // Style reading status
  if (value === 'Read' || value === 'Unread') {
    cell.classList.add(
      value === 'Read' ? 'book-status-read' : 'book-status-unread'
    );
  }

  row.append(cell);
}

    bookList.append(row);
  }
}

// Populate genre filter
function populateGenreFilter() {
  const genreFilter = document.querySelector('#genreFilter');

  const genres = [
    ...new Set(books.map((book) => book.genre))
  ];

  genres.sort();

  genreFilter.replaceChildren();

  const allOption = document.createElement('option');
  allOption.value = 'all';
  allOption.textContent = 'All Genres';

  genreFilter.append(allOption);

  for (const genre of genres) {
    const option = document.createElement('option');

    option.value = genre.toLowerCase();
    option.textContent = genre;

    genreFilter.append(option);
  }
}

// Filter books by title, genre and reading status
function filterBooks() {
  const search = document
    .querySelector('#bookSearch')
    .value
    .trim()
    .toLowerCase();

  const genre = document.querySelector('#genreFilter').value;

  const status = document.querySelector('#readFilter').value;

  const filteredBooks = books.filter((book) => {
    const matchesTitle =
      book.title.toLowerCase().includes(search);

    const matchesGenre =
      genre === 'all' ||
      book.genre.toLowerCase() === genre;

    const matchesStatus =
      status === 'all' ||
      (status === 'read' && book.read) ||
      (status === 'unread' && !book.read);

    return matchesTitle && matchesGenre && matchesStatus;
  });

  displayBooks(filteredBooks);
}

// Add a new book
document
  .querySelector('#addBookForm')
  .addEventListener('submit', (event) => {
    event.preventDefault();

    const title = document
      .querySelector('#bookTitle')
      .value
      .trim();

    const author = document
      .querySelector('#bookAuthor')
      .value
      .trim();

    const genre = document
      .querySelector('#bookGenre')
      .value
      .trim();

    const added = addBook(title, author, genre);

    document.querySelector('#addBookMessage').textContent =
      added
        ? 'Book added successfully!'
        : 'A book with this title already exists.';

    if (!added) {
      return;
    }

    event.target.reset();

    populateGenreFilter();
    displaySummary();
    filterBooks();
  });

// Remove a book
document
  .querySelector('#removeBookForm')
  .addEventListener('submit', (event) => {
    event.preventDefault();

    const id = Number(
      document.querySelector('#removeBookId').value
    );

    const removed = removeBookById(id);

    document.querySelector('#removeBookMessage').textContent =
      removed
        ? `Book ${id} removed successfully.`
        : `Book ${id} was not found.`;

    event.target.reset();

    populateGenreFilter();
    displaySummary();
    filterBooks();
  });

// Mark a book as read
document
  .querySelector('#markAsReadForm')
  .addEventListener('submit', (event) => {
    event.preventDefault();

    const id = Number(
      document.querySelector('#markBookId').value
    );

    const marked = markAsRead(id);

    document.querySelector('#markAsReadMessage').textContent =
      marked
        ? `Book ${id} marked as read!`
        : `Book ${id} was not found or is already read.`;

    event.target.reset();

    displaySummary();
    filterBooks();
  });

// Display unread books
document
  .querySelector('#unreadBooksButton')
  .addEventListener('click', () => {
    const unreadBooks = getUnreadBooks();

    displayResults(
      '#unreadBooksList',
      unreadBooks.map((book) =>
        `${book.title} — ${book.author}`
      )
    );
  });

// Search books by genre
document
  .querySelector('#genreButton')
  .addEventListener('click', () => {
    const genre = document
      .querySelector('#genreSearch')
      .value
      .trim();

    if (!genre) {
      displayResults('#genreResults', []);
      return;
    }

    const results = getBooksByGenre(genre);

    displayResults(
      '#genreResults',
      results.map((book) =>
        `${book.title} — ${book.author}`
      )
    );
  });

// Search books by author
document
  .querySelector('#authorButton')
  .addEventListener('click', () => {
    const author = document
      .querySelector('#authorSearch')
      .value
      .trim();

    if (!author) {
      displayResults('#authorResults', []);
      return;
    }

    const results = getBooksByAuthor(author);

    displayResults(
      '#authorResults',
      results.map((book) =>
        `${book.title} — ${book.genre}`
      )
    );
  });

// Reusable function for displaying results
function displayResults(selector, results) {
  const list = document.querySelector(selector);

  list.replaceChildren();

  if (results.length === 0) {
    results = ['No results found.'];
  }

  for (const result of results) {
    const item = document.createElement('li');

    item.textContent = result;

    list.append(item);
  }
}

// Search and filter event listeners
document
  .querySelector('#bookSearch')
  .addEventListener('input', filterBooks);

document
  .querySelector('#genreFilter')
  .addEventListener('change', filterBooks);

document
  .querySelector('#readFilter')
  .addEventListener('change', filterBooks);

// Reset filters
document
  .querySelector('#resetFilters')
  .addEventListener('click', () => {
    document.querySelector('#bookSearch').value = '';

    document.querySelector('#genreFilter').value = 'all';

    document.querySelector('#readFilter').value = 'all';

    displayBooks();
  });

// Initial page rendering
populateGenreFilter();
displaySummary();
displayBooks();
