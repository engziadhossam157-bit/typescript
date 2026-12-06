export class Storage<T> {
  private items: T[] = [];

  public addItem(item: T): void {
    this.items.push(item);
  }

  public removeItem(item: T): boolean {
    const index = this.items.indexOf(item);
    if (index === -1) return false;
    this.items.splice(index, 1);
    return true;
  }

  public getAllItems(): T[] {
    return [...this.items];
  }

  public findItem(predicate: (item: T) => boolean): T | undefined {
    return this.items.find(predicate);
  }

  get size(): number {
    return this.items.length;
  }
}
