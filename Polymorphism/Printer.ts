class Printer {
    print(): void {
        console.log("Printing document");
    }
}

class ColorPrinter extends Printer {
    print(): void {
        console.log("Printing in Color");
    }
}

class BlackAndWhitePrinter extends Printer {
    print(): void {
        console.log("Printing in Black and White");
    }
}

const color = new ColorPrinter();
color.print();

const blackWhite = new BlackAndWhitePrinter();
blackWhite.print();