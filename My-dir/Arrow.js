function Car() {
    this.speed = 0;
    this.speedUp = function(speed) {
        this.speed = speed;              // actually update speed
        let self = this;
        setTimeout(function() {
            console.log(self.speed);     // prints 80 after 1s
        }, 1000);
    };
}

let car1 = new Car();
car1.speedUp(80);