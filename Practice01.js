//Sum of Positives: Given an array of numbers, return the sum of all positive ones. (Hint: .filter().reduce())
const num01 = [2,-4,13,17,-41,56,76,27,44];
const sumofpositivenumbers= num01.filter(num => num>0).reduce((acc,val) => acc+val,0)
//console.log(sumofpositivenumbers);

//String to Number: Convert an array of string numbers ["1", "2"] into actual numbers [1, 2]. (Hint: .map())
const num02 = ['34','67','89','14','38'];
const stringToNum = num02.map(Number);
//console.log(stringToNum);


//Filter by Type: Given a mixed array [1, "a", 2, "b"], return only the numbers. (Hint: typeof)
const num03 = ['a',9,'v',6,'d',4];
const typeOf = num03.filter(num => typeof num === 'number');
//console.log(typeOf)

//Find the Needle: Find the index of a specific string in an array. (Hint: .indexOf or .findIndex)
const veg = ['tomato','potato','cauliflower','chilly','onion'];
const  IndexOF = veg.indexOf('chilly');
//onsole.log(IndexOF)

//Remove Duplicates: Remove duplicate numbers from an array. (Hint: new Set() or .filter())
const arr = [6,7,2,4,7,3,2,1,5,6];
const newSet =  new Set(arr)
//console.log(newSet);


//Object Access: Given a user object { name: "A", address: { city: "X" } }, safely access the city. (Hint: Optional chaining ?.)
const userObject = {
    name:'Aplha',
    address:{city:'Lucknow'}

}
 const element = userObject.address.city
 //console.log(element)


 //Simple Sort: Sort an array of numbers from lowest to highest. (Hint: .sort((a,b) => a-b))

 const list01 = [34,5,2,23,15,11,10]
 const sortedarray  =  list01.sort()
 // console.log(sortedarray)

//Capitalize: Capitalize the first letter of every string in an array. (Hint: .map() + string manipulation)
const num04 = ['mango','airplane','wierd','date','happy'];
const capitalizeWords = num04.map(word => word.charAt(0).toUpperCase() + word.slice(1));   //Without slice(1), your output array would just be single capital letters: ['M', 'A', 'W', 'D', 'H'].

//console.log(capitalizeWords);

//Check All: Return true if all numbers in an array are even. (Hint: .every())

 const arrnum = [29,22,17,41,28,49,51,18]
 const result = arrnum.every(element => element % 2 == 0?true:false)
 //console.log(result);

//Check Any: Return true if the list contains the name "Admin". (Hint: .some() or .includes())

const nameList = ["Major","General","Mahawat","Masseeiah","kinght","Admin"]

 const listcontains = nameList.some(nameofelement => nameofelement == "Admin")
 //console.log(listcontains);


 //ASYNC BASICS

 //The 2-Second Delay: Write a function that logs "Hello" after exactly 2 seconds. (Hint: setTimeout)

 function secondsDelay(name){
    setTimeout(()=>{
        //console.log(`Hello ${name}`)
    },2000);
 }
  const newsecond = secondsDelay("Prince");
 //console.log(newsecond) //undefined because the function does not return anything, it just logs to the console after 2 seconds.


 //Basic Promise: Create a Promise that resolves with the string "Success". (Hint: Promise.resolve)

 const Promisefxn = new Promise((resolve,reject)=>{
    setTimeout(()=>{
   const success = true;
if(success){
    resolve("Success");
}else{
    reject(new Error("Server Down"));
}
 },2000);
 });

 Promisefxn.then((message) =>{
    //console.log(message);
 }).catch((error) =>{
   // console.log(error);
 })


 //Async/Await Wrapper: Wrap a fetch call in an async function and log the result

 async function fetchingUrl(url){
    try{
     const newUrl = await fetch(url);

     if(!newUrl.ok){
       // throw new Error(`Error fetching data`)
     }
     const newdata = await newUrl.json();

    // console.log(newdata);

 }catch(error){
   // console.log('Fetch error',error);

 }
 }

 //fetchingUrl("https://jsonplaceholder.typicode.com/todos/1")



//Try/Catch Block: Write a function that tries to JSON parse a bad string and catches the error.

/*function JSONparse(word){
    
 try {
   const newString = JSON.parse(word)
      console.log('Sucessfully parsed',newString)
   
 } catch (error) {
   console.log("Error:Valid JSON required")
 }
}
JSONparse('Hello')
JSONparse('{"name":"Vedas","age":25}')*/


//IN OBJECTS CALCULATE THE TOTAL MARKS
/*const StudentMarks = {
    maths:89,
    english:67,
    hindi:55,
    science:78
}
const totalMarks = Object.values(StudentMarks).reduce((total, studentmarks) => total + studentmarks)

console.log(totalMarks)*/


const user = {name: "Aamin Simmi Singh"}
 user.city = "Delhi"
const keyname = "status";
user[keyname] = "active";
const updatedUser = {...user, age:23,role:"admin"}
console.log(updatedUser);


/*const user ={
    name:"ABC",
    city:"Delhi",
    role:"Admin"
}

for(const [key,value] of Object.entries(user)){
    console.log(`${key}:${value}`)
}*/