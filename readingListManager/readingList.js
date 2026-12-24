import { books } from './data.js';

// Add a new book
function addBook(title, author, genre) {
   // Validate input types
  if (
    typeof title !== 'string' ||
    typeof author !== 'string' ||
    typeof genre !== 'string'
  ) {
    return false;
  }
  
  // Prevent empty strings
  if (
    !title.trim() ||
    !author.trim() ||
    !genre.trim()
  ) {
    return false;
  }

  // Prevent duplicate titles
  const alreadyExists = books.some(
    (book) =>
      book.title.trim().toLowerCase() === title.trim().toLowerCase()
  );

  if (alreadyExists) {
    return false;
  }

const newBook = {
  id: books.length
    ? Math.max(...books.map((book) => book.id)) + 1
    : 1,
  title: title.trim(),
  author: author.trim(),
  genre: genre.trim(),
  read: false
};

  books.push(newBook);
  return true;
}

// Remove a book by ID
function removeBookById(id) {
  const index = books.findIndex(
    (book) => book.id === id
  );

  if (index === -1) {
    return false;
  }

  books.splice(index, 1);
  return true;
}

// Mark a book as read
function markAsRead(id) {
  const book = books.find(
    (book) => book.id === id
  );

  if (!book || book.read) {
    return false;
  }

  book.read = true;
  return true;
}

// Get unread books
function getUnreadBooks() {
  return books.filter((book) => !book.read);
}

// Get books by genre
function getBooksByGenre(genre) {
  return books.filter(
    (book) =>
      book.genre.toLowerCase().includes(genre.trim().toLowerCase())
  );
}

// Get books by author
function getBooksByAuthor(author) {
  return books.filter(
    (book) =>
      book.author.toLowerCase().includes(author.trim().toLowerCase())
  );
}

// Search books by title
function searchBooksByTitle(search) {
  return books.filter(
    (book) => book.title.toLowerCase().includes(search.toLowerCase())
  );
}

// Calculate total number of books
function getTotalBooks() {
  return books.length;
}

// Calculate number of read books
function getReadBooksCount() {
  return books.filter((book) => book.read).length;
}

// Calculate number of unread books
function getUnreadBooksCount() {
  return books.filter((book) => !book.read).length;
}

// Export functions and books
export {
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
};
