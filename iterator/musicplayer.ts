export {};

interface MyIterator<T> {
  hasNext(): boolean;
  next(): T;
}

class BackwardsIterator implements MyIterator<String> {
  private collection: string[];
  private position: number;

  constructor(collection: string[]) {
    this.collection = collection;
    this.position = collection.length - 1;
  }

  hasNext(): boolean {
    return this.position >= 0;
  }

  next(): string {
    const item = this.collection[this.position];
    this.position -= 1;
    return item;
  }
}

const songs = ["Track 1", "Track 2", "Track 3"];
const reverseGuide = new BackwardsIterator(songs);

while (reverseGuide.hasNext()) {
  console.log(reverseGuide.next());
}
