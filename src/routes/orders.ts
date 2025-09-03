import { Router } from "express"

import { OrderController } from "@/controllers/order-controller"

const ordersRoutes = Router()

const orderController = new OrderController()

ordersRoutes.post("/", orderController.create)
ordersRoutes.get("/table-session/:table_session_id", orderController.index)
ordersRoutes.get("/table-session/:table_session_id/total", orderController.show)

export { ordersRoutes }