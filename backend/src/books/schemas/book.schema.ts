import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';
import { BookStatus } from '../enum/BookStatus';

@Schema({ timestamps: true })
export class Book extends Document {
  @Prop({ required: true })
  title: string;

  @Prop()
  author: string;

  @Prop()
  genre: string;

  @Prop()
  publishedYear: number;

  @Prop()
  price: number;

  // statut du livre (disponible, emprunté, en retard)
  @Prop({
    type: String,
    enum: BookStatus,
    default: BookStatus.AVAILABLE })
  status: BookStatus;

  // informations sur l’emprunt
  @Prop()
  borrower?: string; // nom de l’emprunteur (ou un ObjectId vers un User si tu veux faire un module user)

  @Prop()
  borrowedDate?: Date;

  @Prop()
  returnDate?: Date;
}

export const BookSchema = SchemaFactory.createForClass(Book);
