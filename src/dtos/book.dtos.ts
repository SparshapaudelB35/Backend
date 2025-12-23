import { z } from "zod";
import { BookSchema } from "../types/book.type";
//Data Transfer Object = DTO
// How ro process request and response data

export const CreateBookDTO = BookSchema.pick({ id: true, title: true });
export type CreateBookDTO = z.infer<typeof CreateBookDTO>;
