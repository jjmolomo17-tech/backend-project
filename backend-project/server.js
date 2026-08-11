// Import Express framework
import express from "express";

// Create an Express application
const app = express();

// Middleware to parse JSON request bodies
app.use(express.json());

// ----------------------
// Mock Data (Books API)
// ----------------------
let books = [
  { id: 1, title: "The Alchemist", author: "Paulo Coelho" },
  { id: 2, title: "1984", author: "George Orwell" }
];

// ----------------------
// CRUD Operations
// ----------------------

// ✅ GET - Retrieve a single book by ID
app.get("/books/:id", (req, res) => {
  const book = books.find(b => b.id === parseInt(req.params.id));
  if (!book) {
    return res.status(404).send("Book not found");
  }
  res.json(book);
});

// ✅ POST - Add a new book
app.post("/books", (req, res) => {
  const newBook = {
    id: books.length + 1, // auto-increment ID
    title: req.body.title,
    author: req.body.author
  };
  books.push(newBook);
  res.status(201).json(newBook);
});

// ✅ PUT - Update a book by ID
app.put("/books/:id", (req, res) => {
  const book = books.find(b => b.id === parseInt(req.params.id));
  if (!book) {
    return res.status(404).send("Book not found");
  }

  // Update fields if provided
  book.title = req.body.title || book.title;
  book.author = req.body.author || book.author;

  res.json(book);
});

// ✅ DELETE - Remove a book by ID
app.delete("/books/:id", (req, res) => {
  books = books.filter(b => b.id !== parseInt(req.params.id));
  res.status(204).send(); // No content response
});

// ----------------------
// Start Server
// ----------------------
app.listen(3000, () => {
  console.log("Backend API running on http://localhost:3000");
});
