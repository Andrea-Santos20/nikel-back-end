import { Request, Response } from "express";
import repository from "../database/repository";

class AuthController {
    async create(req: Request, res: Response) {
        const { login, password } = req.body;

        if (!login || !password) {
            return res.status(400).json({ success: false, msg: "Login e senha são obrigatórios." });
        }

        try {
            const user = await repository.users.findUnique({
                where: { login }
            });

            if (!user || user.password !== password) {
                return res.status(401).json({ success: false, msg: "Login ou senha inválidos." });
            }

            return res.status(200).json({ success: true, msg: "Login realizado com sucesso!", data: user });
        } catch (error) {
            return res.status(500).json({ success: false, msg: "Erro ao realizar login." });
        }
    }
}

export default AuthController;