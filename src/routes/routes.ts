import { Router } from "express";
import UserController from "../controller/user.controller";
import userCreate from "../middleware/user-create.middleware";
import userUpdate from "../middleware/user-update.middleware";
import existUser from "../middleware/user-exist.middleware";
import TransactionController from "../controller/transaction.controller";
import transactionCreate from "../middleware/transaction-create.middleware";
import existTransaction from "../middleware/transaction-exist.middleware";
import transactionUpdate from "../middleware/transaction-update.middleware ";
import AuthController from "../controller/auth.controller";
import auth from "../middleware/auth.middleware";

const router = Router();

const controllerAuth = new AuthController();
router.post('/login', controllerAuth.create.bind(controllerAuth));

const controllerUser = new UserController();
router.post("/users", userCreate, controllerUser.create);
//AUTH ROUTES
router.use(auth);
router.get("/users", controllerUser.index);
router.get("/users/:id", existUser, controllerUser.show);
router.put("/users/:id", [existUser, userUpdate], controllerUser.update);
router.delete("/users/:id", existUser, controllerUser.delete);

const controllerTransaction =  new TransactionController();
router.get("/transactions", controllerTransaction.index);
router.get("/transactions/:id", existTransaction, controllerTransaction.show);
router.post("/transactions", transactionCreate, controllerTransaction.create);
router.put("/transactions/:id", [existTransaction, transactionUpdate], controllerTransaction.update);
router.delete("/transactions/:id", existTransaction, controllerTransaction.delete);

export default router;