import z from "zod";
import { UserSchema } from "../types/user.type";

export const CreateUserDto = UserSchema.pick(
  {
    username: true,
    email: true,
    password: true,
    firstName: true,
    lastName: true,
  }

).extend({
  confirmPassword: z.string().min(6),
}
).refine(
  (data) => data.password === data.confirmPassword,
  {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  }
);

export type CreateUserDto = z.infer<typeof CreateUserDto>;