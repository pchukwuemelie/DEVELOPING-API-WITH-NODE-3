import {
    CreateNoteDto,
} from '../types/note.types';

export const createNoteValidator = (
    data: CreateNoteDto
): string[] => {
    const errors: string[] = [];

    if(!data.title?.trim()) {
        errors.push("Title is required");
    }

    if(!data.content?.trim()) {
        errors.push("Content is required");
    }

    if(!data.category?.trim()) {
        errors.push("Category is required");
    }

    return errors;
}