import type { Book } from "../../types";
import "../../styles/BookItem.css"

interface BookItemProps {
  book: Book;
  borrowerName: string;
  setBorrowerName: (name: string) => void;
  borrowBook: (id: string) => void;
  returnBook: (id: string) => void;
  deleteBook: (id: string) => void;
  loading: boolean;
}

function BookItem({ book, borrowerName, setBorrowerName, borrowBook, returnBook, deleteBook, loading }: BookItemProps) {
  const getStatusDisplay = (status: string) => {
    const statusText: Record<string, string> = {
      available: "Disponible",
      borrowed: "Emprunté",
      late: "En retard",
    };
    return <span className={`bookitem-status bookitem-status-${status}`}>Statut : {statusText[status] || status}</span>;
  };

  return (
    <li className="bookitem-card">
      <div className="bookitem-header">
        <h3 className="bookitem-title">{book.title}</h3>
        <button
          className="bookitem-delete-btn"
          onClick={() => deleteBook(book._id!)}
          disabled={loading}
        >
          🗑️ Supprimer
        </button>
      </div>
      
      <div className="bookitem-info">
        <span className="bookitem-author">Par {book.author}</span>
        <div className="bookitem-meta">
          <span className="bookitem-genre">{book.genre}</span>
          <span className="bookitem-year">{book.publishedYear}</span>
          <span className="bookitem-price">{book.price.toFixed(2)} €</span>
        </div>
      </div>

      {getStatusDisplay(book.status)}

      {book.status === "borrowed" && (
        <div className="bookitem-borrowed-section">
          <div className="bookitem-borrower-info">
            <div className="bookitem-borrower-name">👤 Emprunté par : {book.borrower}</div>
            <div className="bookitem-return-date">
              📅 À rendre avant : {book.returnDate ? new Date(book.returnDate).toLocaleDateString("fr-FR") : "N/A"}
            </div>
          </div>
          <button 
            className="bookitem-btn bookitem-btn-return" 
            onClick={() => returnBook(book._id!)} 
            disabled={loading}
          >
            ✅ Rendre
          </button>
        </div>
      )}

      {book.status === "late" && (
        <div className="bookitem-borrowed-section">
          <div className="bookitem-borrower-info">
            <div className="bookitem-borrower-name">👤 Emprunté par : {book.borrower}</div>
            <div className="bookitem-return-date">
              📅 Date de retour dépassée : {book.returnDate ? new Date(book.returnDate).toLocaleDateString("fr-FR") : "N/A"}
            </div>
          </div>
          <button 
            className="bookitem-btn bookitem-btn-return" 
            onClick={() => returnBook(book._id!)} 
            disabled={loading}
          >
            ✅ Rendre
          </button>
        </div>
      )}

      {book.status === "available" && (
        <div className="bookitem-borrow-section">
          <input
            className="bookitem-borrower-input"
            placeholder="Nom de l'emprunteur"
            value={borrowerName}
            onChange={(e) => setBorrowerName(e.target.value)}
          />
          <button 
            className="bookitem-btn bookitem-btn-borrow" 
            onClick={() => borrowBook(book._id!)} 
            disabled={loading}
          >
            📖 Emprunter
          </button>
        </div>
      )}
    </li>
  );
}

export default BookItem;