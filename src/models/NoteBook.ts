import { Note } from "./Note";
import type { User } from "./User";

export class NoteBook {
  private readonly notes: Note[] = [];
  private nextNoteId = 1;

  constructor(
    public readonly id: number,
    public name: string,
  ) {}

  public addNote(title: string, content: string, author: User): Note {
    const note = new Note(this.nextNoteId++, title, content, author);
    this.notes.push(note);
    return note;
  }

  public removeNote(noteId: number): boolean {
    const index = this.notes.findIndex((note) => note.id === noteId);
    if (index === -1) return false;
    this.notes.splice(index, 1);
    return true;
  }

  public getNote(noteId: number): Note | undefined {
    return this.notes.find((note) => note.id === noteId);
  }

  public getNotes(): readonly Note[] {
    return [...this.notes];
  }

  public clear(): void {
    this.notes.length = 0;
  }
}
