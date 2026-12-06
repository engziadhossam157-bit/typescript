import type { User } from "./User";

export class Note {
  constructor(
    public readonly id: number,
    public title: string,
    public content: string,
    public readonly author: User,
  ) {}

  get userId(): number {
    return this.author.id;
  }

  public preview(maxLength = 30): string {
    if (this.content.length <= maxLength) return this.content;
    return this.content.slice(0, maxLength).trimEnd() + "...";
  }
}
