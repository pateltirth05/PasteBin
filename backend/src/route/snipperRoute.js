import express from 'express'
import  {createSnippet, getSnippetbyId } from '../controller/snippetController.js'

const router=express.Router()

router.post("/",createSnippet)
router.get("/:id",getSnippetbyId)
export default router