import { Router } from 'express'
import * as studentHandler from '../handler/studentHandler.js'

const router = Router()

router.get('/students', studentHandler.getStudents)
router.post('/students', studentHandler.addStudents)
router.put('/students/:id', studentHandler.updateStudent)
router.delete('/students/:id', studentHandler.deleteStudent)

export default router
