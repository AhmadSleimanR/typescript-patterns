class GameSettings{
    private static instance: GameSettings;
    private volume: number;

    private constructor(){
        this.volume = 50;
    }

    public static getInstance(): GameSettings{
        if(!GameSettings.instance){
            GameSettings.instance = new GameSettings();
        }
        return GameSettings.instance;
    }

    setVolume(volume: number){
        this.volume = volume;
    }

    getVolume(){
        return this.volume;
    }

}

const menuScreen = GameSettings.getInstance();
menuScreen.setVolume(90);
const gameScreen = GameSettings.getInstance();
console.log(gameScreen.getVolume());
