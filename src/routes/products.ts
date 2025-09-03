import { Router } from "express"

import { ProductController } from "@/controllers/product-controller"

const productsRoutes = Router()
const productController = new ProductController()

productsRoutes.post("/", productController.create)
productsRoutes.get("/", productController.index)
productsRoutes.put("/:id", productController.update)
productsRoutes.delete("/:id", productController.remove)

export { productsRoutes }