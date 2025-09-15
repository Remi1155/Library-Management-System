import "../../styles/FiltersForm.css"
import React from "react";
import type { FormEvent } from "react";

interface Filters {
  search: string;
  genre: string;
  status: string;
  minPrice: string;
  maxPrice: string;
  minYear: string;
  maxYear: string;
}

interface FiltersFormProps {
  filters: Filters;
  setFilters: React.Dispatch<React.SetStateAction<Filters>>;
  onSubmit: (e: FormEvent) => void;
  onReset: () => void;
  loading: boolean;
}

function FiltersForm({ filters, setFilters, onSubmit, onReset, loading }: FiltersFormProps) {
  return (
    <div className="filters-container">
      <h3 className="filters-title">🔎 Rechercher / Filtrer</h3>
      <form onSubmit={onSubmit} className="filters-form">
        <div className="filters-grid">
          
          <div className="filters-field">
            <label className="filters-label">Recherche:</label>
            <input
              className="filters-input"
              placeholder="Titre ou Auteur"
              value={filters.search}
              onChange={(e) => setFilters({ ...filters, search: e.target.value })}
            />
          </div>

          <div className="filters-field">
            <label className="filters-label">Genre:</label>
            <input
              className="filters-input"
              placeholder="Genre"
              value={filters.genre}
              onChange={(e) => setFilters({ ...filters, genre: e.target.value })}
            />
          </div>

          <div className="filters-field">
            <label className="filters-label">Statut:</label>
            <select
              className="filters-select"
              value={filters.status}
              onChange={(e) => setFilters({ ...filters, status: e.target.value })}
            >
              <option value="">-- Statut --</option>
              <option value="available">Disponible</option>
              <option value="borrowed">Emprunté</option>
              <option value="late">En retard</option>
            </select>
          </div>

          <div className="filters-field">
            <label className="filters-label">Prix min:</label>
            <input
              className="filters-input"
              placeholder="Prix min"
              type="number"
              min={0}
              step="0.01"
              value={filters.minPrice}
              onChange={(e) => setFilters({ ...filters, minPrice: e.target.value })}
            />
          </div>

          <div className="filters-field">
            <label className="filters-label">Prix max:</label>
            <input
              className="filters-input"
              placeholder="Prix max"
              type="number"
              min={0}
              step="0.01"
              value={filters.maxPrice}
              onChange={(e) => setFilters({ ...filters, maxPrice: e.target.value })}
            />
          </div>

          <div className="filters-field">
            <label className="filters-label">Année min:</label>
            <input
              className="filters-input"
              placeholder="Année min"
              min={1500}
              type="number"
              value={filters.minYear}
              onChange={(e) => setFilters({ ...filters, minYear: e.target.value })}
            />
          </div>

          <div className="filters-field">
            <label className="filters-label">Année max:</label>
            <input
              className="filters-input"
              placeholder="Année max"
              min={1500}
              max={new Date().getFullYear()}
              type="number"
              value={filters.maxYear}
              onChange={(e) => setFilters({ ...filters, maxYear: e.target.value })}
            />
          </div>

        </div>

        <div className="filters-actions">
          <button type="submit" className="filters-btn filters-btn-primary" disabled={loading}>
            {loading ? "⏳ Recherche..." : "🔍 Appliquer"}
          </button>
          <button type="button" className="filters-btn filters-btn-secondary" onClick={onReset}>
            🔄 Réinitialiser
          </button>
        </div>
      </form>
    </div>
  );
}

export default FiltersForm;