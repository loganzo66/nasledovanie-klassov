// class User{
//     constructor(newName , newAge){
//         this.name = newName
//         this.age = newAge
//     }
//  getInfo(){
//     return `Имя: ${this.name} Возраст: ${this.age}`
//  }
// }

// let user = new User("Bers" , 21)
// let user2 = new User("Ruha" , 20)
// console.log(user, user2);


// class Admin extends User{
//     constructor(newName , newAge, isAdmin){
//         super(newName , newAge)
//         this.isAdmin - isAdmin
//     }
// }

// let admin = new Admin("Islam" , 18 , true)
// console.log(admin.getInfo());

// console.log(admin);



// class Granta {
//     constructor(newMarka, newModel, newYear) {
//         this.newMarka = newMarka;
//         this.newModel = newModel;
//         this.newYear = newYear;
//     }
// }                                                                                          // модель, цвет, память

// let granta = new Granta("Lada", "Granta", 2013);
// console.log(granta);

// class Options extends Granta {
//     constructor(newMarka, newModel, newYear, FL) {
//         super(newMarka, newModel, newYear);
//         this.FL = FL;
//     }
// }

// let options = new Options("Lada", "Granta", 2018, "FL");
// console.log(options);






class Phone {
    constructor(newBrand) {
        this.newBrand = newBrand;
    }
    getBrand(){
        return `Brand: ${this.newBrand}`
    }
}

class Iphone extends Phone {
    constructor(newModel, newStorage, newColor) {
        super("Apple");
        this.newModel = newModel;
        this.newStorage = newStorage;
        this.newColor = newColor;
    }
}

let iphone = new Iphone("17", 256, "white");
console.log(iphone);

class Samsung extends Phone {
    constructor(newModel, newStorage, newColor) {
        super("Samsung"); 
        this.newModel = newModel;
        this.newStorage = newStorage;
        this.newColor = newColor;
    }
}
let samsung = new Samsung("S25", 512, "black");


console.log(iphone.getBrand());
console.log(samsung.getBrand());

