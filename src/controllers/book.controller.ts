import { Request, Response } from "express";
import { BookService } from "../services/book.service";
import { CreateBookDTO } from "../dtos/book.dtos";
import { Book } from "../types/book.type";

let bookService: BookService = new BookService;

//schema, more than type checking - runtime validation
// what defines the shape of data, what validates data -> book


// export type Book = {
//   id: String;
//   title: string;
//   date?: string;
// };

export class BookController {
  createBook = (req: Request, res: Response) => {
    try {
      const validation = CreateBookDTO.safeParse(req.body);
      if (!validation.success) {
        return res.status(400).json({ errors: validation.error });
      }
      const { id, title } = req.body; // destructure

      const newBook: Book = bookService.createBook({ id, title })
      return res.status(201).json(newBook);

    } catch (error: Error | any) {
      return res.status(400).json({ message: error.message ?? "Something went wrong"});

    }

  };

  getBooks = (req: Request, res: Response) => {
    let books = bookService.getAllBooks();
    res.status(200).json(books);
  };

  getBookById = (req:Request , res:Response) => {
    let response = bookService.getBookById(req.params.bookid);
    res.status(200).json(response);
  }
}
