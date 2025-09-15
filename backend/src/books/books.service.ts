import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Book } from './schemas/book.schema';

@Injectable()
export class BooksService {
  constructor(@InjectModel(Book.name) private bookModel: Model<Book>) {}

  async create(bookData: any): Promise<Book> {
    const newBook = new this.bookModel(bookData);
    return newBook.save();
  }

  async findAll(filters: any = {}): Promise<Book[]> {
    const query: any = {};

    // Filtre par recherche texte (titre ou auteur)
    if (filters.search) {
      query.$or = [
        { title: { $regex: filters.search, $options: 'i' } },
        { author: { $regex: filters.search, $options: 'i' } },
      ];
    }

    // Filtre par genre
    if (filters.genre) {
      query.genre = { $regex: filters.genre, $options: 'i' };
    }

    // Filtre par statut
    if (filters.status) {
      query.status = filters.status;
    }

    // Filtre par prix
    if (filters.minPrice || filters.maxPrice) {
      query.price = {};
      if (filters.minPrice) query.price.$gte = Number(filters.minPrice);
      if (filters.maxPrice) query.price.$lte = Number(filters.maxPrice);
    }

    // Filtre par année de publication
    if (filters.minYear || filters.maxYear) {
      query.publishedYear = {};
      if (filters.minYear) query.publishedYear.$gte = Number(filters.minYear);
      if (filters.maxYear) query.publishedYear.$lte = Number(filters.maxYear);
    }

    // Retourne les livres triés par date de création (plus récent d'abord)
    return this.bookModel.find(query).sort({ createdAt: -1 }).exec();
  }

  async findOne(id: string): Promise<Book | null> {
    return this.bookModel.findById(id).exec();
  }

  async update(id: string, data: any): Promise<Book | null> {
    return this.bookModel.findByIdAndUpdate(id, data, { new: true }).exec();
  }

  async remove(id: string): Promise<Book | null> {
    return this.bookModel.findByIdAndDelete(id).exec();
  }
}
