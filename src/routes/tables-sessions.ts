import { Router } from "express"

import { TablesSessionsController } from "@/controllers/tables-sessions-controller"

const tablesSessionRoutes = Router()

const tablesSessionsController = new TablesSessionsController()

tablesSessionRoutes.post("/", tablesSessionsController.create)
tablesSessionRoutes.get("/", tablesSessionsController.index)
tablesSessionRoutes.patch("/:id", tablesSessionsController.update)

export { tablesSessionRoutes }