import { Router } from "express"

import { productsRoutes } from "./products"
import { tablesRoutes } from "./tables"
import { tablesSessionRoutes } from "./tables-sessions"
import { ordersRoutes } from "./orders"

const routes = Router()

routes.use("/products", productsRoutes)
routes.use("/tables", tablesRoutes)
routes.use("/tables-sessions", tablesSessionRoutes)
routes.use("/orders", ordersRoutes)

export { routes }