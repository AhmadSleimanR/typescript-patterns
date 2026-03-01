export {};

interface DocumentState {
  publish(): void;
}

class DocumentItem {
  private docState: DocumentState;

  constructor() {
    this.docState = new DraftState(this);
  }

  changeState(docState: DocumentState) {
    this.docState = docState;
  }

  publish() {
    this.docState.publish();
  }
}

class DraftState implements DocumentState {
  constructor(private document: DocumentItem) {}

  publish() {
    console.log("Moving to Moderation");
    this.document.changeState(new ModerationState(this.document));
  }
}

class ModerationState implements DocumentState {
  constructor(private document: DocumentItem) {}

  publish() {
    console.log("Moving to published");
    this.document.changeState(new PublishedState());
  }
}

class PublishedState implements DocumentState {
  publish() {
    console.log("Already published");
  }
}

const doc = new DocumentItem();
doc.publish();
doc.publish();
doc.publish();
