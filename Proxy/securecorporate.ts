export {};

interface Database {
  display(): void;
}

class SecretDatabase implements Database {
  display() {
    console.log("SECRET DATA: Aliens exist! 👽");
  }
}

class SecurityProxy implements Database {
  constructor(
    private database: Database,
    private password: string,
  ) {}

  display() {
    if (this.password === "Pikachu") {
      this.database.display();
    } else {
      console.log("Access Denied");
    }
  }
}

const realDB = new SecretDatabase();

const safeProxy = new SecurityProxy(realDB, "wrongpass");
safeProxy.display(); // Should print "Access Denied"

const adminProxy = new SecurityProxy(realDB, "Pikachu");
adminProxy.display(); // Should print "Aliens exist!"
