import { Book } from "../types/book.type";  

const books: Book[] = [
  { id: "A-1", title: "1984", date: "2022-08-21" },
  { id: "B-1", title: "To Kill a Mockingbird" },
];

export interface IBookRepository{
  getAllBooks(): Book[];
  getOneBook(id:String): Book | undefined;
  createBook (book:Book): Book;
}

export class BookRepository implements IBookRepository {
  getAllBooks(): Book[] {
    return books;
  }
  getOneBook(id: String) {
    return books.find(book =>book.id ===id);
  }
  createBook(book: Book) {
    books.push(book);
    return book;
  }

}