import express from 'express'
import createSnippet from '../controller/snippetController.js'

const router=express.Router()

router.post("/",createSnippet)

export default router