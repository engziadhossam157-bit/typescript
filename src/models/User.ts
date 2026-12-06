import type { NoteBook } from "./NoteBook";

export class User {
  private static readonly MIN_AGE = 18;
  private static readonly MAX_AGE = 60;

  private _age: number;

  private readonly notebooks: NoteBook[] = [];

  constructor(
    public readonly id: number,
    public name: string,
    protected email: string,
    private password: string,
    protected phone: string,
    age: number,
  ) {
    this._age = User.validateAge(age);
  }

  get age(): number {
    return this._age;
  }

  set age(value: number) {
    this._age = User.validateAge(value);
  }

  private static validateAge(age: number): number {
    if (!(age >= User.MIN_AGE && age <= User.MAX_AGE)) {
      throw new RangeError(
        `Age must be between ${User.MIN_AGE} and ${User.MAX_AGE}, got ${age}`,
      );
    }
    return age;
  }

  public checkPassword(candidate: string): boolean {
    return this.password === candidate;
  }

  public displayInfo(): void {
    console.log(`ID: ${this.id}`);
    console.log(`Name: ${this.name}`);
    console.log(`Email: ${this.email}`);
    console.log(`Phone: ${this.phone}`);
    console.log(`Age: ${this._age}`);
    console.log(`Notebooks: ${this.notebooks.length}`);
  }

  public addNotebook(notebook: NoteBook): void {
    if (!this.notebooks.includes(notebook)) {
      this.notebooks.push(notebook);
    }
  }

  public removeNotebook(notebookId: number): NoteBook | undefined {
    const index = this.notebooks.findIndex((nb) => nb.id === notebookId);
    if (index === -1) return undefined;
    const [removed] = this.notebooks.splice(index, 1);
    return removed;
  }

  public getNotebooks(): readonly NoteBook[] {
    return [...this.notebooks];
  }
}
