//console.table({city:"bangalore",pincode:560068})
/*let balance = 123;


//NEW KEYWORD
let anotherBalance = new Number(123);
console.log(anotherBalance);     // we use new keyword to create object for Number class to store number as object
console.log(balance);
console.log(anotherBalance.valueOf()); */

const { FilePresentOutlined, ResetTvRounded } = require("@mui/icons-material")


//UNDEFINED AND NULL
/*let firstName = null;  
let lastName = undefined;  
console.log(firstName); // null means variable is declared and initialized with null value
console.log(lastName);// undefined means variable is declared but not initialized with any value
*/


//BACKTICKS
/*let myString = "hii";
let userName = "Simmi";
let OldGreet = myString + " " + userName;
console.log(OldGreet);

console.log(`Hii $(userName) welcome to ES6`); //by using backtick we can use variable inside string without concatenation
*/

//SYMBOL
/*let sm1 = Symbol("aamin");
let sm2 = Symbol("aamin");
console.log(sm1===sm2); //false because symbol is unique
*/

/*let isValue = "2"
console.log(Number(isValue))     // Here it is trying to covert the string to number
*/


/*let isValue = "2cbd"
console.log(typeof Number(isValue))*/


/*let teaTypes = ["herbel tea", "white tea", "masala tea"]

 let tea = teaTypes[1]
 teaTypes[1] = "jasimine tea"
 console.log(teaTypes)*/


 /*let topCities = ["bangalore", "chennai", "mumbai", "delhi"]
 let hardCopyCities = [...topCities]  //spread operator is used to create a hard copy of the array
 topCities.pop();
 console.log(hardCopyCities) //nothing will be affected in hard copy array  bcz it is a hard copy
 console.log(topCities) //original array will be affected
 */


/* let teaCollection = []
 let tea
 do {
    tea = prompt(`Enter your favorite tea(type "stop" to finish)`);

    if(tea !== "stop"){
        teaCollection.push(tea)
    }
 } while (tea !== "stop" );*/


 /*make a list of teas and stop the when it finds "chai" 
 Store the chai in a new array named "SelectedTeas".
 */

 /*let teas = ["green tea", "black tea", "chai", "oolong tea"];

 let SelectedTeas = [];

 for(let i = 0; i<teas.length;i++){
    if(teas[i] === 'chai'){
        break;
    }
    SelectedTeas.push(teas[i])
 }*/


  /*let numbers = [1,2,3,4,5];
  let smallNumbers = [];

  for(const num of numbers){
    if(num ===4){
        break;
    }
    smallNumbers.push(num);
  }*/

/*
    let citiesPopulation = {
        London: 9600000,
        "New York" : 8400000,
        Tokyo: 9000000,
        Mumbai: 12400000
    }
   let cityNewPopulation = {};

   for (const city  in citiesPopulation){
    //console.log(citiesPopulation[city]);          // we use square bracket notation to access the value of the key in object
    cityNewPopulation[city] = citiesPopulation[city] 
    
   }
   console.log(cityNewPopulation);
*/



/*let citiesPopulation = {
        London: 9600000,
        "New York" : 8400000,
        Tokyo: 9000000,
        Mumbai: 12400000
    }
 let largeCities = {};
    for (const city in citiesPopulation){ 
       if(citiesPopulation[city] < 30000000){
        largeCities[city] = citiesPopulation[city]
       } 
        
    }*/

/*let teaCollection = ["green tea", "black tea", "chai", "oolong tea"];

let availableTeas = [];

teaCollection.forEach((tea) => {
    console.log(tea);
    
});*/


/*let teaCollection = ["green tea", "black tea", "chai", "oolong tea"];
let availableTeas = [];

teaCollection.forEach(function(tea){   //the for each loop provides to write any fucntionality inside it 
    if(tea ==="chai"){
        return;
    }
    availableTeas.push(tea);
})
console.log(availableTeas);*/

let availableTeas = teaCollection.filter(tea => tea !== "chai");


//FUNCTION
/*function makeTea(typeOFTea){
  return `Making ${typeOFTea}`;

}
let teaOrder  = makeTea("black tea")
console.log(teaOrder);
*/

//FUNTION WITHIN FUNCTION
/*function orderTea(teaType){
    function confirmOrder(){
        return `Order comfirmed for chai`;
    }
    //confirmOrder---->reference 
    //confirmOrder()----->execution
    return confirmOrder()     //here the orderTea function is returning the result of confirmOrder function
}

let orderConfirmation = orderTea("black tea");
console.log(orderConfirmation)*/

//ARROW FUNCTION
/*const calculateTotal = (price,quantity) =>{
    return price*quantity;
}
let totalCost = calculateTotal(408*100)
console.log(totalCost);
*/

//HIGHER ORDER FUNCTION
/* A function that takes another function as an argument or returns a function as a result is called a higher-order function. 
They are used to abstract or isolate actions, effects, or async flow control using callbacks, promises, and async/await.

function makeTea(typeOfTea){   // this is the actual function that will be passed as an argument
    return `maketea: ${typeOfTea}`;
}

function processTeaOrder(teaFunction){  //here teaFunction is used as parameter which will receive the function as an argument
    return teaFunction("earl grey");
}

let teaOrder = processTeaOrder(makeTea);   //here makeTea is a function which is passed as an argument to processTeaOrder function for parameter teaFunction
console.log(teaOrder);  
*/
function giveOrder(yourorder){
    return `giveOrder: ${yourorder}`;
}

function processOrder(OrderFunction){
    return OrderFunction("BlueBell");
}
let placeOrder = processOrder(giveOrder);
console.log(placeOrder);


//int this example createTeaMaker is a higher order function which returns another function
/*function createTeaMaker(name){
    return function(teatype){
        return `Making ${teatype}  ${name}`;
    };
}
let teaMaker = createTeaMaker("samsung");  //here createTeaMaker is called and it returns the inner function which is stored in teaMaker variable
let teaOrder = teaMaker("green tea");  //here teaMaker is called with argument "green tea" which is passed to the inner function as parameter teatype
console.log(teaOrder);*/


//OBJECT 
/*let computer = {cpu : 12};
let lenovo = {
    screen : "HD",
     __proto__:computer       // properties manaully added
    };
let tomHardware = {};

//console.log(`computer`, computer.__proto__);
console.log(`lenovo`, lenovo.__proto__);
*/


/*let genericCar = {tyres:4}

let tesla = {
    driver:"AI"   // specified property 
}
Object.setPrototypeOf(tesla, genericCar);  // inherited here the property
console.log(`tesla`, tesla)
console.log(`tesla`, genericCar);
console.log(`tesla`,tesla.tyres);
console.log(`tesla`,Object.getPrototypeOf(tesla));
*/


//CONSTRUCTOR FUNCTION WITH NEW AND THIS KEYWORD
/*function Person(name,age){
    this.name = name;         //here this refers to the current object being created
    this.age = age;
}
let person1 = new Person("Ami",25);  // here new keyword is used to create an object of Person class
let person2 = new Person("Sam",30);
console.log(person1);
console.log(person2);*/


/*function myNewDress(color,style){
    this.color = color
    this.style = function(){
      return  `the color of the dress os ${this.color}`;
    }
}

let dress1 = new myNewDress("blue");
console.log(dress1.style());*/

function Anime(title){
  this.title = title;
}

Anime.prototype.getName = function(){        // adding method to prototype for Anime class to get the name of the anime
   return  `NAME of the anime is ${this.title}`
};

let anime1 = new Anime("Your Name");
//console.log(anime1.getName())


/*function Drink(name){
    if(!new.target){
        throw new Error("Drink must be called with a new keyword");

    }
    this.name = name;
}
let drink1 = new Drink("coffee");
let drink2 = Drink("tea"); // will throw error because new keyword is missing
//console.log(drink1);
//console.log(drink2);
*/


//Object Methods
let car = {
    make:"Toyota",
    model:"Camry",
    year:2024,
    start:function(){
        return `${this.make} car got started in ${this.year}`;
    },
};
//console.log(car.start());

Array.prototype.amin = function(){
return `Custom method ${this}`;
}
let myArray = [1,2,3,4,5];
//console.log(myArray.amin());   //here amin is a custom method added to the array prototype


//CLASS
class Vehicle{
    constructor(make,model){
       this.make = make;
       this.model = model; 
    }
    start(){                                                   //these are the functions inside the class calles as methods
        return `${this.make} is a car from ${this.model}`;
    }
}

class Car extends Vehicle{
    drive(){
        return `${this.make} : This is an inheritence example`;
    }
}
let myCar = new Car("Toyota","Corolla");
//console.log(myCar.start());
//console.log(myCar.drive());



//ENCAPSULATION
class BankAccount{
    #balance = 0;       //this is a private field that cannot be accessed outside the class


    deposit(amount){
        this.#balance += amount;   //here #balance is accessed within the class
        return this.#balance;  
    }

    getBalance(){                              //just a name givn to the method
        return `$ ${this.#balance}`;      //it is a getter method to access the private field outside the class
    }
} 

let account = new BankAccount();
//console.log(account.balance); //undefined because balance is private
//console.log(account.getBalance()); //accessing private field using getter method


//ABSTRACTION

/*class CoffeMachine{
    //call DB
    // filter value
start(){
    return ` Starting the machine.....`;
}

brewCoffee(){
    //complex calculation                  
    return ` Brewing Coffee`;         // the return part except the calculations
}
pressButton(){                 // here we are using 2 methods to call in one
     let msgOne = this.start();
     let msgTwo = this.brewCoffee();
     return `${msgOne} + ${msgTwo}`;
}
}
let myMachine = new CoffeeMachine();
//console.log(myMachine.start());
//console.log(myMachine.brewCoffee());
//console.log(myMachine.pressButton());   
*/



//POLYMORPHISM
 /*class Bird{
    fly(){
        return `Birds fly in the sky....`;
    }
 }

 class Penguins extends Bird{
    fly(){
        return `Penguins can't fly........`;
    }
 }

 let bird = new Bird();
 let penguin = new Penguins();
 console.log(bird.fly());
 console.log(penguin.fly());*/




 //STATIC METHOD      --->these are the methods which can be called by the class itself

 class Calculator{
    static add(a,b){
        return a+b
    }
 }

/*let miniCalc = new Calculator();// here we don't need any object that need to access this property
console.log(miniCalc.add(4,5));*/  // here we can't use it bcz it will show the error being not defined

console.log(Calculator.add(4,5));


//GETTERs ANS SETTERs 
class Employee{
    #salary;// ← private field (cannot be accessed outside the class)
    constructor(name,salary){
        if(salary<0){
            throw new Error("Salary cannot be in negative");
        }
        this.name = name
        this.#salary = salary
    }

    getSalary(password){
        if(password ==="admin345"){
            return this.#salary;
        }else{
            return "access denied";
        }
    }
/*The constructor initializes the name and #salary fields.

It immediately checks if salary is negative — if yes, 
it throws an error and stops object creation.*/

    get salary(){                               //This getter runs whenever you try to read emp.salary.
       return `You are not allowed to see salary`;  //But instead of returning the actual salary,
                                                      //  it returns a message saying you can’t see it — for confidentiality.
    }
    set salary(value){  //This setter runs whenever you assign a new value to salary.
      if(value<0){      //It checks if the new salary is valid (> 0).
        console.error("Invalid Salary")  //If not, it logs an error.
     }else{
        this.#salary = value
    }
}

}
let emp = new Employee("Rohan", 50000);
//console.log(emp.#salary); // ❌ Error: Private field '#salary' must be declared in an enclosing class
