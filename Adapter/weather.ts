interface WeatherProvider {
    getTemperature(): number;
}

class USWeatherApi {
  getTemperatureInFahrenheit(): number {
    return Math.random() * 134;
  }
}

class USWeatherAdapter implements WeatherProvider {
  private api: USWeatherApi;

  constructor(api: USWeatherApi) {
    this.api = api;
  }

  getTemperature(): number {
    return  (this.api.getTemperatureInFahrenheit() - 32) * 5/9 
  }

  
}
