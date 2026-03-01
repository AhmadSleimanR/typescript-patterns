export {};

interface Handler {
  setNext(handler: Handler): Handler;
  handle(amount: number): void;
}

class AbstractHandler implements Handler {
  nextHandler: Handler | null = null;
  setNext(handler: Handler): Handler {
    this.nextHandler = handler;
    return handler;
  }

  handle(amount: number): void {
    if (this.nextHandler) {
      this.nextHandler.handle(amount);
    }
  }
}

class FiftyHandler extends AbstractHandler {
  handle(amount: number): void {
    if (amount >= 50) {
      let remainder: number = amount % 50;
      let numBills: number = (amount - remainder) / 50;
      console.log(`Dispensing ${numBills} $50 bills`);
      if (remainder > 0) {
        super.handle(remainder);
      }
      return;
    }
    super.handle(amount);
  }
}

class TwentyHandler extends AbstractHandler {
  handle(amount: number): void {
    if (amount >= 20) {
      let remainder: number = amount % 20;
      let numBills: number = (amount - remainder) / 20;
      console.log(`Dispensing ${numBills} $20 bills`);
      if (remainder > 0) {
        super.handle(remainder);
      }
      return;
    }
    super.handle(amount);
  }
}

class TenHandler extends AbstractHandler {
  handle(amount: number): void {
    if (amount >= 10) {
      let remainder: number = amount % 10;
      let numBills: number = (amount - remainder) / 10;
      console.log(`Dispensing ${numBills} $10 bills`);
    }
  }
}

const h50 = new FiftyHandler();
const h20 = new TwentyHandler();
const h10 = new TenHandler();
h50.setNext(h20).setNext(h10);
h50.handle(130);
