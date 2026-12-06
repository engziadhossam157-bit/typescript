import { User } from "./User";
import type { NoteBook } from "./NoteBook";

export type NoteAction =
  | { type: "edit"; title?: string; content?: string }
  | { type: "delete" };

export class Admin extends User {
  constructor(
    id: number,
    name: string,
    email: string,
    password: string,
    phone: string,
    age: number,
  ) {
    super(id, name, email, password, phone, age);
  }

  public manageNote(notebook: NoteBook, noteId: number, action: NoteAction): boolean {
    const note = notebook.getNote(noteId);
    if (!note) {
      console.log(`[Admin ${this.name}] Note #${noteId} not found in "${notebook.name}".`);
      return false;
    }

    switch (action.type) {
      case "edit":
        if (action.title !== undefined) note.title = action.title;
        if (action.content !== undefined) note.content = action.content;
        console.log(`[Admin ${this.name}] Edited note #${noteId} in "${notebook.name}".`);
        return true;
      case "delete":
        notebook.removeNote(noteId);
        console.log(`[Admin ${this.name}] Deleted note #${noteId} from "${notebook.name}".`);
        return true;
    }
  }

  public override displayInfo(): void {
    super.displayInfo();
    console.log("Role: Admin");
  }
}
