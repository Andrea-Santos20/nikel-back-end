import { Request, Response } from "express";
import repository from "../database/repository";

class TransactionController {
    async index(req: Request, res: Response) {
        try {
            const transactions = await repository.transactions.findMany();

            return res.status(200).json({ success: true, data: transactions });
        } catch (error) {
            return res.status(500).json({ sucess: false, msg: "Erro ao buscar as transações." })
        }
    }

    async create(req: Request, res: Response) {
        const {value, type, description, date} = req.body;

        try {
            const transaction = await repository.transactions.create({
                data: {
                    value: Number(value),
                    date: new Date(date), 
                    type: Number(type),
                    description
                }
            })
    
            return res.status(200).json({ sucess: true, msg: "Lançamento realizado com sucesso."});
        } catch (error) {
            return res.status(500).json({ sucess: false, msg: "Erro ao cadastrar transação." })
        }
    }

    async show(req: Request,  res: Response) {
        const { id } = req.params;
         try {
            const transaction = await repository.transactions.findUnique({
                where: {
                    id: Number(id)
                }
            });
    
            return res.status(200).json({ sucess: true, data: transaction });
        } catch (error) {
            return res.status(500).json({ sucess: false, msg: "Erro ao busar a transação." })
        }
    }

    async update(req: Request,  res: Response) {
        const { id } = req.params;
        const {value, type, description, date} = req.body;

         try {
            const updateDB = await repository.transactions.update({
                where: { id: Number(id) },
                data: {
                    value: Number(value),
                    date: new Date(date), 
                    type: Number(type),
                    description,
                }
            })
    
            return res.status(200).json({ sucess: true, msg: "Lançamento atualizado com sucesso."});
        } catch (error) {
            return res.status(500).json({ sucess: false, msg: "Erro ao atualizar a transação." })
        }
    }

    async delete(req: Request,  res: Response){
        const { id } = req.params;

        try {
            const deleteDB = await repository.transactions.delete({
                where: { id: Number(id) }
            })
             return res.status(200).json({ sucess: true, msg: "Lançamento excluído com sucesso."});
        } catch (error) {
            return res.status(500).json({ sucess: false, msg: "Erro ao excluir transação." })
        }
    }
}

export default TransactionController;