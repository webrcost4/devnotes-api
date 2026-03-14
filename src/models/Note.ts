import { Schema, model, type Document } from 'mongoose';

export interface NoteDocument extends Document {
  title: string;
  content: string;
  tags: string[];
  createdAt: Date;
}

// The model represents a technical note stored in MongoDB.
const noteSchema = new Schema<NoteDocument>(
  {
    title: {
      type: String,
      required: true,
      trim: true
    },
    content: {
      type: String,
      required: true,
      trim: true
    },
    tags: {
      type: [String],
      default: []
    },
    createdAt: {
      type: Date,
      default: Date.now
    }
  },
  {
    versionKey: false
  }
);

const Note = model<NoteDocument>('Note', noteSchema);

export default Note;
