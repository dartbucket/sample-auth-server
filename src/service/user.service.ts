import { injectable } from "inversify";
import { User, IUser } from "../model/user/model";
import { CreateUserInput } from "../model/user/schema";

@injectable()
export class UserService {
  async createUser(input: CreateUserInput): Promise<IUser> {
    const createdUser = User.create(input);
    return createdUser;
  }

  async getUserById(id: string): Promise<IUser | null> {
    const user = await User.findById(id);
    return user;
  }

  async getUserByEmail(email: string): Promise<IUser | null> {
    const user = await User.findOne({ email });
    return user;
  }
}
