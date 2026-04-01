import { NextFunction, Request, Response } from "express";
import repository from "../database/repository";

async function auth(req: Request, res: Response, next: NextFunction) {
    const { user, password } = req.headers;

    if (user && password) {

        const userLogged = await repository.users.findUnique({
            where: { login: String(user) }
        });

        if (userLogged && userLogged.password === String(password)) {
            return next();
        }
    }

    return res.status(401).json({
        success: false,
        msg: "Usuário não logado."
    });
}

export default auth;