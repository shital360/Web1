class Instrument {
    play(): void {
        console.log("Playing instrument");
    }
}

class Guitar extends Instrument {
    play(): void {
        console.log("Guitar is playing");
    }
}

class Piano extends Instrument {
    play(): void {
        console.log("Piano is playing");
    }
}

class Drum extends Instrument {
    play(): void {
        console.log("Drum is playing");
    }
}

const guitar = new Guitar();
guitar.play();

const piano = new Piano();
piano.play();

const drum = new Drum();
drum.play();