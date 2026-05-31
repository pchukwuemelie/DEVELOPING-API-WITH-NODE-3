export interface CreateNoteDto {
    title: string;
    content: string;
    category: string; 
}

export interface UpdateNoteDto {
    title?: string;
    content?: string;
    category?: string;
}

export interface NoteResponse{
    id: string;
    title: string;
    content: string;
    category: string;
    createdAt: Date;
    updatedAt: Date;
}