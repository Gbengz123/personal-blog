import { Router } from "express"
import asyncHandler from "../../middleware/aynchHandler.js"
import * as postController from '../../controllers/post.controller.js'

const userCategoriesRouter = Router()

userCategoriesRouter.get('/', asyncHandler(postController.getCategories))

export default userCategoriesRouter