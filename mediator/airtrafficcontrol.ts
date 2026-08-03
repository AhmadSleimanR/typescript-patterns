export {};

interface ATCMediator {
  requestLanding(aircraftName: string): void;
}

interface Aircraft {
  land(): void;
}

class ATC implements ATCMediator {
  public isRunwayClear: boolean = true;

  requestLanding(aircraftName: string): void {
    if (this.isRunwayClear) {
      console.log(`${aircraftName} has landed`);
      this.isRunwayClear = false;
    } else {
      console.log(`${aircraftName} landing denied. Runway full`);
    }
  }
}

class Airplane implements Aircraft {
  constructor(
    private name: string,
    private atc: ATC,
  ) {}

  land() {
    console.log(`${this.name} is requesting to land...`);
    this.atc.requestLanding(this.name);
  }
}

class Helicopter {}

class Runway {}

class Helipad {}

const tower = new ATC();
const flight1 = new Airplane("Boeing 747", tower);
const flight2 = new Airplane("Cessna 172", tower);

flight1.land();
flight2.land();
