import Note, { type NoteDocument } from '../models/Note';

export interface NoteInput {
  title: string;
  content: string;
  tags?: string[];
}

// Services hold the business logic and database interaction for notes.
export async function createNote(noteData: NoteInput): Promise<NoteDocument> {
  return Note.create({
    ...noteData,
    tags: noteData.tags ?? []
  });
}

export async function getAllNotes(): Promise<NoteDocument[]> {
  return Note.find().sort({ createdAt: -1 });
}

export async function getNoteById(id: string): Promise<NoteDocument | null> {
  return Note.findById(id);
}

export async function updateNote(id: string, noteData: NoteInput): Promise<NoteDocument | null> {
  return Note.findByIdAndUpdate(
    id,
    {
      ...noteData,
      tags: noteData.tags ?? []
    },
    {
      new: true,
      runValidators: true
    }
  );
}

export async function deleteNote(id: string): Promise<NoteDocument | null> {
  return Note.findByIdAndDelete(id);
}
