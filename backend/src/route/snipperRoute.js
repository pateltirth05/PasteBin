import express from 'express'
import  {createSnippet, deleteSnippetbyId, getSnippetbyId } from '../controller/snippetController.js'

const router=express.Router()

router.post("/",createSnippet)
router.get("/:id",getSnippetbyId)
router.delete("/:id",deleteSnippetbyId)
export default router