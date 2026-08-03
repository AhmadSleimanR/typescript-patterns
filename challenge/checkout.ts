export {};

// ==========================================
// 1. SINGLETON: The Logger
// ==========================================
class Logger {
  // TODO: Make this a Singleton!
  // Hint: private static instance, private constructor, public static getInstance()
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

// ==========================================
// 2. STRATEGY: The Pricing Strategies
// ==========================================
interface PricingStrategy {
  calculate(price: number): number;
}

// TODO: Create RegularPricing (returns price)
// TODO: Create VIPPricing (returns price * 0.8)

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

// ==========================================
// 3. OBSERVER: The Listeners
// ==========================================
interface Observer {
  update(orderId: string): void;
}

// TODO: Create EmailService class that implements Observer. (Logs "Email sent for order: X")
// TODO: Create InventoryService class that implements Observer. (Logs "Inventory updated for order: X")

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
// ==========================================
// THE CONTEXT: The Checkout System
// ==========================================
class Checkout {
  private listeners: Observer[] = [];
  private strategy: PricingStrategy;

  constructor(strategy: PricingStrategy) {
    this.strategy = strategy;
  }

  // Observer Methods
  subscribe(observer: Observer) {
    this.listeners.push(observer);
  }

  // The Main Action
  processOrder(orderId: string, basePrice: number) {
    const logger = Logger.getInstance();

    // 1. Calculate price using Strategy
    const finalPrice = this.strategy.calculate(basePrice);
    logger.log(`Processing order ${orderId} for $${finalPrice}`);

    // 2. Notify Observers
    this.listeners.forEach((listener) => listener.update(orderId));

    logger.log(`Order ${orderId} complete!`);
  }
}

// ==========================================
// TEST SCRIPT (This should run perfectly when you are done)
// ==========================================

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
