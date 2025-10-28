import React, { useState, useEffect } from "react";
import axios from "axios";

const App = () => {
  const [books, setBooks] = useState([]);
  const [form, setForm] = useState({ title: "", author: "", genre: "", year: "" });
  const [editingId, setEditingId] = useState(null);
  const [search, setSearch] = useState(""); 

  const fetchBooks = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/books");
      setBooks(res.data);
    } catch (err) {
      console.error("Error fetching books:", err);
    }
  };

  useEffect(() => {
    fetchBooks();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await axios.put(`http://localhost:5000/api/books/${editingId}`, form);
        setEditingId(null);
      } else {
        await axios.post("http://localhost:5000/api/books", form);
      }
      setForm({ title: "", author: "", genre: "", year: "" });
      fetchBooks();
    } catch (err) {
      console.error("Error saving book:", err);
    }
  };

  const handleEdit = (book) => {
    setForm(book);
    setEditingId(book._id);
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/books/${id}`);
      fetchBooks();
    } catch (err) {
      console.error("Error deleting book:", err);
    }
  };

  // Filtered books based on search
  const filteredBooks = books.filter((book) =>
    book.title.toLowerCase().includes(search.toLowerCase()) ||
    book.author.toLowerCase().includes(search.toLowerCase()) ||
    book.genre.toLowerCase().includes(search.toLowerCase()) ||
    book.year.toString().includes(search)
  );

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>📚 BookNest</h1>

      {/* 🔍 Search Bar */}
      <input
        type="text"
        placeholder="Search by title, author, genre, year..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={styles.search}
      />

      <form onSubmit={handleSubmit} style={styles.form}>
        <input
          placeholder="Title"
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
          style={styles.input}
          required
        />
        <input
          placeholder="Author"
          value={form.author}
          onChange={(e) => setForm({ ...form, author: e.target.value })}
          style={styles.input}
          required
        />
        <input
          placeholder="Genre"
          value={form.genre}
          onChange={(e) => setForm({ ...form, genre: e.target.value })}
          style={styles.input}
          required
        />
        <input
          placeholder="Year"
          type="number"
          value={form.year}
          onChange={(e) => setForm({ ...form, year: e.target.value })}
          style={styles.input}
          required
        />
        <button type="submit" style={styles.button}>
          {editingId ? "Update Book" : "Add Book"}
        </button>
      </form>

      <div style={styles.list}>
        {filteredBooks.map((book) => (
          <div key={book._id} style={styles.card}>
            <h3>{book.title}</h3>
            <p><b>Author:</b> {book.author}</p>
            <p><b>Genre:</b> {book.genre}</p>
            <p><b>Year:</b> {book.year}</p>
            <button onClick={() => handleEdit(book)} style={styles.edit}>Edit</button>
            <button onClick={() => handleDelete(book._id)} style={styles.delete}>Delete</button>
          </div>
        ))}
      </div>
    </div>
  );
};

// Inline CSS
const styles = {
  container: { maxWidth: 700, margin: "auto", padding: 20, fontFamily: "Arial" },
  title: { textAlign: "center", color: "#3f51b5" },
  search: {
    padding: 8,
    borderRadius: 5,
    border: "1px solid #ccc",
    marginBottom: 15,
    width: "100%",
  },
  form: { display: "flex", flexDirection: "column", gap: 10, marginBottom: 20 },
  input: { padding: 8, borderRadius: 5, border: "1px solid #ccc" },
  button: {
    padding: 10,
    backgroundColor: "#3f51b5",
    color: "white",
    border: "none",
    borderRadius: 5,
    cursor: "pointer",
  },
  list: { display: "grid", gap: 15 },
  card: {
    backgroundColor: "#f9f9f9",
    color: "#000", // 👈 Fix: make text visible
    padding: 15,
    borderRadius: 8,
    boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
  },
  edit: {
    backgroundColor: "#4caf50",
    color: "white",
    padding: "5px 10px",
    marginRight: 5,
    border: "none",
    borderRadius: 5,
    cursor: "pointer",
  },
  delete: {
    backgroundColor: "#f44336",
    color: "white",
    padding: "5px 10px",
    border: "none",
    borderRadius: 5,
    cursor: "pointer",
  },
};

export default App;
