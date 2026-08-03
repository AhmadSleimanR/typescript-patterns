export {};

class Logger {
  private static instance: Logger;
  private readonly transactions: string[];

  private constructor() {
    this.transactions = [];
  }

  public static getInstance() {
    if (!Logger.instance) {
      this.instance = new Logger();
    }
    return this.instance;
  }

  log(message: string) {
    console.log(`[LOG]: ${message}`);
    this.transactions.push(message);
  }
}

interface PricingStrategy {
  calculate(price: number): number;
}

class RegularPricing implements PricingStrategy {
  private readonly discount: number = 0;
  calculate(price: number): number {
    return price * (1 - this.discount / 100);
  }
}

class VIPPricing implements PricingStrategy {
  private readonly discount: number = 20;
  calculate(price: number): number {
    return price * (1 - this.discount / 100);
  }
}

interface Observer {
  update(orderId: string): void;
}

class EmailService implements Observer {
  update(orderId: string): void {
    console.log(`Email sent for order: ${orderId}`);
  }
}

class InventoryService implements Observer {
  update(orderId: string): void {
    console.log(`Inventory updated for order: ${orderId}`);
  }
}

class Checkout {
  private listeners: Observer[] = [];
  private strategy: PricingStrategy;

  constructor(strategy: PricingStrategy) {
    this.strategy = strategy;
  }

  subscribe(observer: Observer) {
    this.listeners.push(observer);
  }

  processOrder(orderId: string, basePrice: number) {
    const logger = Logger.getInstance();

    const finalPrice = this.strategy.calculate(basePrice);
    logger.log(`Processing order ${orderId} for $${finalPrice}`);

    this.listeners.forEach((listener) => listener.update(orderId));

    logger.log(`Order ${orderId} complete!`);
  }
}

const email = new EmailService();
const inventory = new InventoryService();

const myCheckout = new Checkout(new VIPPricing());
myCheckout.subscribe(email);
myCheckout.subscribe(inventory);

myCheckout.processOrder("ORDER-99", 100);

// EXPECTED OUTPUT:
// [LOG]: Processing order ORDER-99 for $80
// Email sent for order: ORDER-99
// Inventory updated for order: ORDER-99
// [LOG]: Order ORDER-99 complete!
