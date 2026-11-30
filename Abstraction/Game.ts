abstract class Game {
    abstract start(): void;
}

class FootballGame extends Game {
    start(): void {
        console.log("Football Game Started");
    }
}

class CricketGame extends Game {
    start(): void {
        console.log("Cricket Game Started");
    }
}

const football = new FootballGame();
football.start();

const cricket = new CricketGame();
cricket.start();