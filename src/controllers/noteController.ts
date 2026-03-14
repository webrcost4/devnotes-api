import { type Request, type Response } from 'express';
import mongoose from 'mongoose';
import * as noteService from '../services/noteService';

type NoteParams = {
  id: string;
};

// Controllers receive the HTTP request and delegate the work to services.
export async function createNote(req: Request, res: Response): Promise<void> {
  try {
    const note = await noteService.createNote(req.body);
    res.status(201).json(note);
  } catch (error) {
    res.status(400).json({ message: 'Invalid note data', error });
  }
}

export async function getAllNotes(_req: Request, res: Response): Promise<void> {
  const notes = await noteService.getAllNotes();
  res.status(200).json(notes);
}

export async function getNoteById(req: Request<NoteParams>, res: Response): Promise<void> {
  if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
    res.status(400).json({ message: 'Invalid note id' });
    return;
  }

  const note = await noteService.getNoteById(req.params.id);

  if (!note) {
    res.status(404).json({ message: 'Note not found' });
    return;
  }

  res.status(200).json(note);
}

export async function updateNote(req: Request<NoteParams>, res: Response): Promise<void> {
  if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
    res.status(400).json({ message: 'Invalid note id' });
    return;
  }

  try {
    const note = await noteService.updateNote(req.params.id, req.body);

    if (!note) {
      res.status(404).json({ message: 'Note not found' });
      return;
    }

    res.status(200).json(note);
  } catch (error) {
    res.status(400).json({ message: 'Invalid note data', error });
  }
}

export async function deleteNote(req: Request<NoteParams>, res: Response): Promise<void> {
  if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
    res.status(400).json({ message: 'Invalid note id' });
    return;
  }

  const note = await noteService.deleteNote(req.params.id);

  if (!note) {
    res.status(404).json({ message: 'Note not found' });
    return;
  }

  res.status(204).send();
}
