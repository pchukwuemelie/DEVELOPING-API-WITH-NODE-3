import { Request, Response, NextFunction } from 'express';
import Note from '../models/Note';
import { CreateNoteDto, UpdateNoteDto } from '../types/note.types';
import { TypedRequestBody, TypedRequestParams } from '../types/express.types';
import { AppError } from '../utils/AppError';
import { hasAuthenticatedUser } from '../guards/authGuard';
import { AuthenticatedRequest } from '../types/request.types';


export const getAllNote = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        const notes = await Note.find({
            user: req.user.id,
        });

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
        const note = await Note.findOne({
          _id: req.params.id,
          user: req.user.id,
        });

        if (!note) {
            return next(new AppError("Note not found", 404));
        }

        res.status(200).json(note);
    } catch (error) {
        next(error);
    }
};

export const createNote = async (
    req: AuthenticatedRequest,
    res: Response,
    next: NextFunction
) => {
    if (!hasAuthenticatedUser(req)) {
    return res.status(401).json({
      message: "Unauthorized",
    });
  }

  const note = await Note.create({
    title: req.body.title,
    content: req.body.content,
    category: req.body.category,
    user: req.user.id,
  });

  return res.status(201).json(note);
};

export const deleteNote = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try{
    const note = await Note.findByIdAndDelete({
        _id: req.params.id,
        user: req.user.id,
    });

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
      {
        _id: req.params.id,
        user: req.user.id,
      },
      req.body,
      {
        new: true,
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
      user: req.user.id,
    }).populate("category");

    res.status(200).json(notes);
  } catch (error) {
    next(error);
  }
};