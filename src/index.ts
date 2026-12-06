import { User } from "./models/User";
import { Admin } from "./models/Admin";
import { NoteBook } from "./models/NoteBook";
import { Storage } from "./models/Storage";

function section(title: string): void {
  console.log(`\n===== ${title} =====`);
}

section("1. User");
const ahmed = new User(1, "Ahmed", "ahmed@mail.com", "secret123", "01012345678", 25);
ahmed.displayInfo();
console.log("Password check:", ahmed.checkPassword("secret123"));

try {
  new User(2, "Too Young", "young@mail.com", "pass", "0100000000", 15);
} catch (error) {
  if (error instanceof RangeError) console.log("Rejected:", error.message);
}

try {
  ahmed.age = 61;
} catch (error) {
  if (error instanceof RangeError) console.log("Rejected:", error.message);
}

section("2. Admin");
const sara = new Admin(100, "Sara", "sara@mail.com", "adminPass", "01198765432", 35);
sara.displayInfo();
console.log("Admin is a User:", sara instanceof User);

section("4. NoteBook and Notes (composition)");
const studyBook = new NoteBook(1, "Study");
studyBook.addNote("TypeScript", "Generics let one class work with any type safely.", ahmed);
studyBook.addNote("OOP", "Inheritance, polymorphism, abstraction and encapsulation.", ahmed);
studyBook.addNote("Todo", "Finish assignment 14", ahmed);
console.log(`"${studyBook.name}" has ${studyBook.getNotes().length} notes`);
console.log("Removed note #3:", studyBook.removeNote(3));
console.log(`"${studyBook.name}" now has ${studyBook.getNotes().length} notes`);

section("3 + 6. Note preview and author (association)");
for (const note of studyBook.getNotes()) {
  console.log(`#${note.id} ${note.title}: "${note.preview()}" by ${note.author.name} (userId ${note.userId})`);
}

section("5. User and NoteBooks (aggregation)");
const workBook = new NoteBook(2, "Work");
workBook.addNote("Meeting", "Sprint planning on Sunday at 10 AM", ahmed);
ahmed.addNotebook(studyBook);
ahmed.addNotebook(workBook);
console.log("Ahmed's notebooks:", ahmed.getNotebooks().map((nb) => nb.name).join(", "));

const detached = ahmed.removeNotebook(2);
console.log("Ahmed's notebooks after removing Work:", ahmed.getNotebooks().map((nb) => nb.name).join(", "));
console.log(`Work notebook still exists with ${detached?.getNotes().length} note(s)`);

section("2. Admin managing notes");
sara.manageNote(studyBook, 1, { type: "edit", content: "Generics: write once, use with any type." });
console.log("Note #1 now:", studyBook.getNote(1)?.preview(50));
sara.manageNote(studyBook, 2, { type: "delete" });
sara.manageNote(studyBook, 99, { type: "delete" });
console.log(`"${studyBook.name}" has ${studyBook.getNotes().length} note(s) left`);

section("Polymorphism: displayInfo() on User and Admin");
const people: User[] = [ahmed, sara];
for (const person of people) {
  person.displayInfo();
  console.log("---");
}

section("7. Generic Storage<T>");
const userStorage = new Storage<User>();
userStorage.addItem(ahmed);
userStorage.addItem(sara);
console.log("Users:", userStorage.getAllItems().map((u) => u.name).join(", "));
userStorage.removeItem(ahmed);
console.log("Users after removing Ahmed:", userStorage.getAllItems().map((u) => u.name).join(", "));

const tags = new Storage<string>();
tags.addItem("typescript");
tags.addItem("oop");
tags.addItem("uml");
tags.removeItem("oop");
console.log("Tags:", tags.getAllItems());

const scores = new Storage<number>();
[90, 75, 100].forEach((s) => scores.addItem(s));
console.log("Scores:", scores.getAllItems(), "size:", scores.size);
console.log("First score above 95:", scores.findItem((s) => s > 95));
