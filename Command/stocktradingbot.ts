export {};

//Receiver
class StockMarket {
  buy() {
    console.log("Bought Stock 📈");
  }
  sell() {
    console.log("Sold Stock 📉");
  }
}

interface Command {
  execute(): void;
  undo(): void;
}

class BuyStockCommand implements Command {
  constructor(private stockMarket: StockMarket) {}
  execute(): void {
    this.stockMarket.buy();
  }
  undo(): void {
    this.stockMarket.sell();
  }
}

class SellStockCommand implements Command {
  constructor(private stockMarket: StockMarket) {}

  execute(): void {
    this.stockMarket.sell();
  }

  undo(): void {
    this.stockMarket.buy();
  }
}

class Broker {
  private history: Command[] = [];

  executeCommand(command: Command) {
    command.execute();
    this.history.push(command);
  }

  undoLast() {
    const lastCommand = this.history.pop();
    if (lastCommand) {
      lastCommand.undo();
    }
  }
}

const market = new StockMarket();
const broker = new Broker();
const buyCmd = new BuyStockCommand(market);

broker.executeCommand(buyCmd);
broker.undoLast();
