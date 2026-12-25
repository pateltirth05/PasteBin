import express from 'express'
import  {createSnippet, deleteSnippetbyId, getAllSnippets, getSnippetbyId, updateSnippetbyId } from '../controller/snippetController.js'

const router=express.Router()

router.post("/",createSnippet)
router.get("/:id",getSnippetbyId)
router.get("/",getAllSnippets)
router.delete("/:id",deleteSnippetbyId)
router.put("/:id",updateSnippetbyId)
export default router