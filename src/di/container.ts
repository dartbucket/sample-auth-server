import { Container } from "inversify";
import { UserService } from "../service/user.service";
import { AuthController } from "../controller/auth.controller";
import { ProtectedController } from "../controller/protected.controller";

const container = new Container();

container.bind(UserService).toSelf();
container.bind(AuthController).toSelf();
container.bind(ProtectedController).toSelf();

export default container;
