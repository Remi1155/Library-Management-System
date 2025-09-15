export type BookStatus = "available" | "borrowed" | "late";

export interface Book {
  _id?: string;
  title: string;
  author: string;
  genre: string;
  publishedYear: number;
  price: number;

  // Gestion de l’état du livre
  status: BookStatus;

  // Informations d’emprunt
  borrower?: string;
  borrowedDate?: string; // ISO string depuis MongoDB
  returnDate?: string;   // ISO string depuis MongoDB
}
