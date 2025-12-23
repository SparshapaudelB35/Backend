import { UserRepository } from "../repositories/user.repository";
import { CreateUserDto } from "../dtos/user.dtos";
import bycryptjs from "bcryptjs";

let userRepository = new UserRepository();

export class UserServices{
  async registerUser(data: CreateUserDto){
    // Business logic, check duplicate username/email, hash
    const checkEmail = await userRepository.getUserByEmail(data.email);
    if(checkEmail){
      throw new Error("Email already in use")
    }
    const checkUsername = await userRepository.getUserByUsername(data.username);
    if(checkUsername){
      throw new Error("Username already in use")
    }
    //hash/encrypt password, to not store plain text password - security risk
    const hashedPassword = await bycryptjs.hash(data.password, 10); // 10 -complexcity
    data.password = hashedPassword; // update the password with hashed one
    const newUser = await userRepository.createUser(data);

    return newUser;
  }

}