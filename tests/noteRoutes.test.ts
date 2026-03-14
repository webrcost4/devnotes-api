import request from "supertest";
import mongoose from "mongoose";
import app from "../src/routes/Router";
import * as noteService from "../src/services/noteService";

jest.mock("../src/services/noteService");

const mockedNoteService = noteService as jest.Mocked<typeof noteService>;

describe("Notes routes", () => {
  const noteId = new mongoose.Types.ObjectId().toString();
  const note = {
    _id: noteId,
    title: "Express tips",
    content: "Use middleware to keep request handling clean.",
    tags: ["express", "backend"],
    createdAt: new Date("2026-03-14T10:00:00.000Z"),
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("returns health status", async () => {
    const response = await request(app).get("/health");

    expect(response.status).toBe(200);
    expect(response.body).toEqual({ status: "ok" });
  });

  it("returns swagger documentation redirect", async () => {
    const response = await request(app).get("/docs");

    expect(response.status).toBe(301);
    expect(response.headers.location).toBe("/docs/");
  });

  it("creates a note", async () => {
    mockedNoteService.createNote.mockResolvedValue(note as never);

    const response = await request(app).post("/notes").send({
      title: note.title,
      content: note.content,
      tags: note.tags,
    });

    expect(response.status).toBe(201);
    expect(response.body.title).toBe(note.title);
    expect(mockedNoteService.createNote).toHaveBeenCalledWith({
      title: note.title,
      content: note.content,
      tags: note.tags,
    });
  });

  it("lists notes", async () => {
    mockedNoteService.getAllNotes.mockResolvedValue([note] as never);

    const response = await request(app).get("/notes");

    expect(response.status).toBe(200);
    expect(response.body).toHaveLength(1);
    expect(response.body[0]._id).toBe(noteId);
  });

  it("returns one note by id", async () => {
    mockedNoteService.getNoteById.mockResolvedValue(note as never);

    const response = await request(app).get(`/notes/${noteId}`);

    expect(response.status).toBe(200);
    expect(response.body._id).toBe(noteId);
  });

  it("updates a note", async () => {
    mockedNoteService.updateNote.mockResolvedValue({
      ...note,
      title: "Updated title",
    } as never);

    const response = await request(app).put(`/notes/${noteId}`).send({
      title: "Updated title",
      content: note.content,
      tags: note.tags,
    });

    expect(response.status).toBe(200);
    expect(response.body.title).toBe("Updated title");
  });

  it("deletes a note", async () => {
    mockedNoteService.deleteNote.mockResolvedValue(note as never);

    const response = await request(app).delete(`/notes/${noteId}`);

    expect(response.status).toBe(204);
    expect(response.body).toEqual({});
  });

  it("returns 404 when a note does not exist", async () => {
    mockedNoteService.getNoteById.mockResolvedValue(null);

    const response = await request(app).get(`/notes/${noteId}`);

    expect(response.status).toBe(404);
    expect(response.body.message).toBe("Note not found");
  });
});
