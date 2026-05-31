import { Request, Response, NextFunction } from 'express';
import Note from '../models/Note';
import { CreateNoteDto, UpdateNoteDto } from '../types/note.types';
import { TypedRequestBody, TypedRequestParams } from '../types/express.types';
import { AppError } from '../utils/AppError';

export const getAllNote = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        const notes = await Note.find();

        res.status(200).json(notes);
    } catch (error) {
        next(error);
    }
};

export const getNoteById = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        const note = await Note.findById(req.params.id);

        if (!note) {
            return next(new AppError("Note not found", 404));
        }

        res.status(200).json(note);
    } catch (error) {
        next(error);
    }
};

export const createNote = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        const { title, content, category } = req.body;

        const note = await Note.create({ 
            title, 
            content,
        });

        res.status(201).json(note);
    } catch (error) {
        next(error);
    }
};

export const deleteNote = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try{
    const note = await Note.findByIdAndDelete(req.params.id);

    if (!note) {
        return next(new AppError("Note not found", 404));
    }

    res.status(200).json({
        message: "Note deleted successfully",
    });
} catch (error) {
    next(error);
}
};

export const updateNote = async (
  req: TypedRequestBody<UpdateNoteDto> &
    TypedRequestParams<{ id: string }>,
  res: Response,
  next: NextFunction
) => {
  try {
    const note = await Note.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true,
      }
    ).populate("category");

    if (!note) {
      return res.status(404).json({
        message: "Note not found",
      });
    }

    res.status(200).json(note);
  } catch (error) {
    next(error);
  }
};

export const getNotesByCategory = async (
  req: TypedRequestParams<{
    categoryId: string;
  }>,
  res: Response,
  next: NextFunction
) => {
  try {
    const notes = await Note.find({
      category: req.params.categoryId,
    }).populate("category");

    res.status(200).json(notes);
  } catch (error) {
    next(error);
  }
};