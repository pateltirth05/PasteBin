import express from 'express'
import  {createSnippet, deleteSnippetbyId, getAllSnippets, getSnippetbyId, updateSnippetbyId, verifySnippetPassword } from '../controller/snippetController.js'

const router=express.Router()

router.post("/",createSnippet)
router.get("/:id",getSnippetbyId)
router.get("/",getAllSnippets)
router.delete("/:id",deleteSnippetbyId)
router.put("/:id",updateSnippetbyId)
router.post("/:id/verify",verifySnippetPassword)
export default router