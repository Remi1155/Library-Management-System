import React from "react";
import type { FormEvent } from "react";
import "../../styles/AddBookPopup.css"

interface AddBookPopupProps {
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
  isShowAddForm: boolean;
  onClose: () => void;
}

function AddBookPopup({ 
  newBook, 
  setNewBook, 
  onSubmit, 
  loading, 
  isShowAddForm, 
  onClose 
}: AddBookPopupProps) {
  
  if (!isShowAddForm) return null;

  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  const handleSubmit = (e: FormEvent) => {
    onSubmit(e);
    onClose();
  };

  return (
    <div className="popup-backdrop" onClick={handleBackdropClick}>
      <div className="popup-container">
        <div className="popup-header">
          <h3 className="popup-title">➕ Ajouter un livre</h3>
          <button className="popup-close-btn" onClick={onClose} type="button">
            ✕
          </button>
        </div>
        
        <form onSubmit={handleSubmit} className="popup-form">
          <div className="popup-form-grid">
            <div className="popup-input-group">
              <label className="popup-input-label">Titre *</label>
              <input
                className="popup-input-field"
                placeholder="Entrez le titre du livre"
                value={newBook.title}
                onChange={(e) => setNewBook({ ...newBook, title: e.target.value })}
                required
              />
            </div>
            
            <div className="popup-input-group">
              <label className="popup-input-label">Auteur *</label>
              <input
                className="popup-input-field"
                placeholder="Entrez le nom de l'auteur"
                value={newBook.author}
                onChange={(e) => setNewBook({ ...newBook, author: e.target.value })}
                required
              />
            </div>
            
            <div className="popup-input-group">
              <label className="popup-input-label">Genre</label>
              <input
                className="popup-input-field"
                placeholder="Entrez le genre"
                value={newBook.genre}
                onChange={(e) => setNewBook({ ...newBook, genre: e.target.value })}
              />
            </div>
            
            <div className="popup-input-group">
              <label className="popup-input-label">Année de publication</label>
              <input
                className="popup-input-field"
                placeholder="2024"
                type="number"
                value={newBook.publishedYear}
                onChange={(e) =>
                  setNewBook({ ...newBook, publishedYear: Number(e.target.value) })
                }
              />
            </div>
            
            <div className="popup-input-group">
              <label className="popup-input-label">Prix (€)</label>
              <input
                className="popup-input-field"
                placeholder="0.00"
                type="number"
                step="0.01"
                value={newBook.price}
                onChange={(e) =>
                  setNewBook({ ...newBook, price: Number(e.target.value) })
                }
              />
            </div>
          </div>
          
          <div className="popup-form-actions">
            <button 
              type="button" 
              className="popup-btn popup-btn-secondary" 
              onClick={onClose}
              disabled={loading}
            >
              Annuler
            </button>
            <button 
              type="submit" 
              className="popup-btn popup-btn-primary" 
              disabled={loading}
            >
              {loading ? "⏳ Ajout en cours..." : "➕ Ajouter le livre"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default AddBookPopup;