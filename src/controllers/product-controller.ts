import { z } from "zod"
import { knex } from "@/database/knex"
import { AppError } from "@/utils/AppError"
import { Request, Response, NextFunction } from "express"

class ProductController {
    async create(request: Request, response: Response, next: NextFunction){
        try {
            const bodySchema = z.object({
                name: z.string().trim().min(5),
                price: z.number().gt(0)
            })

            const { name, price } = bodySchema.parse(request.body)

            await knex<ProductRespository>("products").insert({
                name,
                price
            })
            
            return response.status(201).json()
        } catch (error) {
            next(error)
        }
    }

    async index(request: Request, response: Response, next: NextFunction){
        try {
            const { name } = request.query

            const products = await knex<ProductRespository>("products")
                .select()
                .whereLike("name", `%${name ?? ""}%`)
                .orderBy("name")

            return response.json(products)
        } catch (error) {
            next(error)
        }
    }

    async update(request: Request, response: Response, next: NextFunction){
        try {
            const id = z.string()
                .transform((value) => Number(value))
                .refine((value) => !isNaN(value), { message: "id must be a number" })
                .parse(request.params.id)

            const bodySchema = z.object({
                name: z.string().trim().min(6),
                price: z.number().gt(0)
            })

            const product = await knex<ProductRespository>("products").where({ id }).first()

            if(!product){
                throw new AppError("product not found")
            }

            const { name, price } = bodySchema.parse(request.body)

            await knex<ProductRespository>("products").update({ name, price }).where({ id })

            return response.json()
        } catch (error) {
            next(error)
        }
    }

    async remove(request: Request, response: Response, next: NextFunction){
        try {
            const id = z.string()
                .transform((value) => Number(value))
                .refine((value) => !isNaN(value), { message: "id must be a number" })
                .parse(request.params.id)

            const product = await knex<ProductRespository>("products").where({ id }).first()

            if(!product){
                throw new AppError("product not found")
            }
            
            await knex<ProductRespository>("products").delete().where({ id })

            return response.json()
        } catch (error) {
            next(error)
        }
    }
}

export { ProductController }