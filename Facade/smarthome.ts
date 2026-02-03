class Lights {
  dim(level: number) {
    console.log(`Lights dimmed to ${level}%`);
  }
}
class TV {
  turnOn() {
    console.log("TV is ON");
  }
}

class Thermostat {
  setTemp(degrees: number) {
    console.log(`Thermostat set to ${degrees}`);
  }
}

class SmarthomeFacade {
  private lights = new Lights();
  private tv = new TV();
  private thermostat = new Thermostat();

  movieMode() {
    this.lights.dim(20);
    this.tv.turnOn();
    this.thermostat.setTemp(72);
    console.log("MOVIEMODE ready");
  }
}
const home = new SmarthomeFacade();
home.movieMode();
