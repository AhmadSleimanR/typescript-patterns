interface Observer {
  update(message: string): void;
}

class ChatRoom {
  private listeners: Observer[] = [];

  join(listener: Observer) {
    this.listeners.push(listener);
  }

  sendMessage(message: string) {
    this.listeners.forEach((listener) => {
      listener.update(message);
    });
  }
}

// The Listeners
const logger = { update: (msg: string) => console.log(`LOG: ${msg}`) };
const db = { update: (msg: string) => console.log(`SAVING TO DB: ${msg}`) };

// Usage
const room = new ChatRoom();
room.join(logger);
room.join(db);

room.sendMessage("Hello World!");
