import express from 'express';
import {
    getAllNote,
    getNoteById,
    createNote,
    deleteNote,
    updateNote,
    getNotesByCategory,
} from '../controllers/noteController';
import { validateBody } from '../middleware/validate';
import { createNoteValidator } from '../validators/noteValidator';

const router = express.Router();

router.get("/", getAllNote);
router.get("/:id", getNoteById);
router.post("/", validateBody(createNoteValidator), createNote);
router.delete("/:id", deleteNote);
router.put("/:id", updateNote);
router.get("/category/:categoryId", getNotesByCategory);

export default router;