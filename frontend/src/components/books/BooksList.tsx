import { useEffect, useState, useCallback, useMemo } from "react";
import type { FormEvent } from "react";
import axios from "axios";
import "../../styles/BooksList.css";

// Sous-composants
import StatsPanel from "./StatsPanel";
import ErrorMessage from "./ErrorMessage";
import FiltersForm from "./FiltersForm";
import BookItem from "./BookItem";
import type { Book } from "../../types";
import AddBookPopup from "./AddBookPopup";

// Configuration API
const API_BASE_URL = "http://localhost:3000";

// Types pour les filtres
interface Filters {
  search: string;
  genre: string;
  status: string;
  minPrice: string;
  maxPrice: string;
  minYear: string;
  maxYear: string;
}

const initialFiltersState: Filters = {
  search: "",
  genre: "",
  status: "",
  minPrice: "",
  maxPrice: "",
  minYear: "",
  maxYear: "",
};

// Types pour l'ajout de livre
interface NewBookForm {
  title: string;
  author: string;
  genre: string;
  publishedYear: number;
  price: number;
}

const initialBookState: NewBookForm = {
  title: "",
  author: "",
  genre: "",
  publishedYear: new Date().getFullYear(),
  price: 0,
};

function BooksList() {
  const [books, setBooks] = useState<Book[]>([]);
  const [newBook, setNewBook] = useState<NewBookForm>(initialBookState);
  const [borrowerName, setBorrowerName] = useState("");
  const [filters, setFilters] = useState<Filters>(initialFiltersState);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showModal, setShowModal] = useState(false);

  // Gestion des erreurs
  const handleError = useCallback((error: any, message: string) => {
    console.error(error);
    setError(`${message}: ${error.response?.data?.message || error.message}`);
    setTimeout(() => setError(null), 5000);
  }, []);

  // Récupérer les livres
  const fetchBooks = useCallback(
    async (params: Partial<Filters> = {}) => {
      setLoading(true);
      try {
        const cleanParams = Object.fromEntries(
          Object.entries(params).filter(([_, value]) => value !== "")
        );
        const res = await axios.get<Book[]>(`${API_BASE_URL}/books`, {
          params: cleanParams,
        });
        setBooks(res.data);
        setError(null);
      } catch (err) {
        handleError(err, "Erreur lors du chargement des livres");
      } finally {
        setLoading(false);
      }
    },
    [handleError]
  );

  useEffect(() => {
    fetchBooks();
  }, [fetchBooks]);

  // Ajouter un livre
  const addBook = useCallback(
    async (e: FormEvent) => {
      e.preventDefault();
      if (!newBook.title.trim() || !newBook.author.trim()) {
        setError("Le titre et l'auteur sont obligatoires");
        return;
      }
      if (newBook.price < 0) {
        setError("Le prix ne peut pas être négatif");
        return;
      }
      setLoading(true);
      try {
        await axios.post(`${API_BASE_URL}/books`, newBook);
        setNewBook(initialBookState);
        await fetchBooks(filters);
        setError(null);
      } catch (err) {
        handleError(err, "Erreur lors de l'ajout du livre");
      } finally {
        setLoading(false);
      }
    },
    [newBook, filters, fetchBooks, handleError]
  );


  // Emprunter
  const borrowBook = useCallback(
    async (bookId: string) => {
      if (!borrowerName.trim()) {
        setError("Veuillez entrer le nom de l'emprunteur !");
        return;
      }
      setLoading(true);
      try {
        const returnDate = new Date();
        returnDate.setDate(returnDate.getDate() + 14);
        await axios.put(`${API_BASE_URL}/books/${bookId}`, {
          status: "borrowed",
          borrower: borrowerName.trim(),
          borrowedDate: new Date(),
          returnDate,
        });
        setBorrowerName("");
        await fetchBooks(filters);
        setError(null);
      } catch (err) {
        handleError(err, "Erreur lors de l'emprunt");
      } finally {
        setLoading(false);
      }
    },
    [borrowerName, filters, fetchBooks, handleError]
  );

  // Rendre
  const returnBook = useCallback(
    async (bookId: string) => {
      setLoading(true);
      try {
        await axios.put(`${API_BASE_URL}/books/${bookId}`, {
          status: "available",
          borrower: null,
          borrowedDate: null,
          returnDate: null,
        });
        await fetchBooks(filters);
        setError(null);
      } catch (err) {
        handleError(err, "Erreur lors du retour");
      } finally {
        setLoading(false);
      }
    },
    [filters, fetchBooks, handleError]
  );

  // Supprimer
  const deleteBook = useCallback(
    async (bookId: string) => {
      setLoading(true);
      try {
        await axios.delete(`${API_BASE_URL}/books/${bookId}`);
        await fetchBooks(filters);
        setError(null);
      } catch (err) {
        handleError(err, "Erreur lors de la suppression");
      } finally {
        setLoading(false);
      }
    },
    [filters, fetchBooks, handleError]
  );

  // Filtres
  const applyFilters = useCallback(
    (e: FormEvent) => {
      e.preventDefault();
      fetchBooks(filters);
    },
    [filters, fetchBooks]
  );

  const resetFilters = useCallback(() => {
    setFilters(initialFiltersState);
    fetchBooks({});
  }, [fetchBooks]);

  // Statistiques
  const statistics = useMemo(() => {
    const total = books.length;
    const available = books.filter((b) => b.status === "available").length;
    const borrowed = books.filter((b) => b.status === "borrowed").length;
    const late = books.filter((b) => b.status === "late").length;
    return { total, available, borrowed, late };
  }, [books]);

  return (
    <div className="library-container">
      <h3 className="library-title">Biblio manager</h3>
      <div className="library-content">
        <div className="left">
          <FiltersForm
            filters={filters}
            setFilters={setFilters}
            onSubmit={applyFilters}
            onReset={resetFilters}
            loading={loading}
          />
        </div>
        <div className="right">
          <div className="stat-and-add">
            <StatsPanel
              total={statistics.total}
              available={statistics.available}
              borrowed={statistics.borrowed}
              late={statistics.late}
            />

            <ErrorMessage message={error} />

            {/* Bouton pour ouvrir la modal d'ajout */}
            <button className="add-book-btn" onClick={() => setShowModal(true)}>
              ➕ Ajouter un livre
            </button>
            {showModal && (
              <div className="modal-overlay" onClick={() => setShowModal(false)}>
                <div className="modal-content" onClick={e => e.stopPropagation()}>
                  <button className="close-modal" onClick={() => setShowModal(false)}>&times;</button>
                  {/* <AddBookForm
                newBook={newBook}
                setNewBook={setNewBook}
                onSubmit={addBook}
                loading={loading}
              /> */}
                  <AddBookPopup
                    newBook={newBook}
                    setNewBook={setNewBook}
                    onSubmit={addBook}
                    loading={loading}
                    isShowAddForm={showModal}
                    onClose={() => setShowModal(false)}
                  />
                </div>
              </div>
            )}
          </div>

          <div className="books-section">
            <h2 className="section-title">📖 Liste des livres ({books.length})</h2>
            {loading && <p>⏳ Chargement...</p>}
            <ul className="books-list">
              {books.map((book) => (
                <BookItem
                  key={book._id}
                  book={book}
                  borrowerName={borrowerName}
                  setBorrowerName={setBorrowerName}
                  borrowBook={borrowBook}
                  returnBook={returnBook}
                  deleteBook={deleteBook}
                  loading={loading}
                />
              ))}
            </ul>
            {books.length === 0 && !loading && (
              <p style={{ textAlign: "center", color: "#6b7280", fontSize: "1.1rem" }}>
                📚 Aucun livre trouvé. Ajoutez votre premier livre !
              </p>
            )}
          </div>
        </div>
      </div>
    </div>

  );
}

export default BooksList;
