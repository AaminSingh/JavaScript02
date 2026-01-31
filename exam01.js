/*console.log("Hello from Simmi")
console.log(window)
console.log(document.getElementsByTagName("h1"))*/


//IMPORT

//default import
/*import multiply from  "./exam02";

//named import
import {add, subtract} from "./exam02";

console.log(add(5,9));

console.log(multiply(3,9));*/

const mathOperations = require("./exam02");

console.log(mathOperations.add(4,7));

console.log(mathOperations.multiply(6,8));