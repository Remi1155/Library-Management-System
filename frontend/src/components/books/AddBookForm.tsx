import React from "react";
import type { FormEvent } from "react";
import "../../styles/AddBookForm.css"

interface AddBookFormProps {
  newBook: {
    title: string;
    author: string;
    genre: string;
    publishedYear: number;
    price: number;
  };
  setNewBook: React.Dispatch<React.SetStateAction<any>>;
  onSubmit: (e: FormEvent) => void;
  loading: boolean;
}

function AddBookForm({ newBook, setNewBook, onSubmit, loading }: AddBookFormProps) {
  return (
    <div className="form-container">
      <h3 className="section-title">➕ Ajouter un livre</h3>
      <form onSubmit={onSubmit}>
        <div className="form-grid">
          <input
            className="input-field"
            placeholder="Titre *"
            value={newBook.title}
            onChange={(e) => setNewBook({ ...newBook, title: e.target.value })}
            required
          />
          <input
            className="input-field"
            placeholder="Auteur *"
            value={newBook.author}
            onChange={(e) => setNewBook({ ...newBook, author: e.target.value })}
            required
          />
          <input
            className="input-field"
            placeholder="Genre"
            value={newBook.genre}
            onChange={(e) => setNewBook({ ...newBook, genre: e.target.value })}
          />
          <input
            className="input-field"
            placeholder="Année"
            type="number"
            value={newBook.publishedYear}
            onChange={(e) =>
              setNewBook({ ...newBook, publishedYear: Number(e.target.value) })
            }
          />
          <input
            className="input-field"
            placeholder="Prix (€)"
            type="number"
            value={newBook.price}
            onChange={(e) =>
              setNewBook({ ...newBook, price: Number(e.target.value) })
            }
          />
        </div>
        <button type="submit" className="btn btn-primary" disabled={loading}>
          {loading ? "⏳ Ajout..." : "➕ Ajouter"}
        </button>
      </form>
    </div>
  );
}

export default AddBookForm;
