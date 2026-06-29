//ASYNCHRONOUS

function sayHello(){
//console.log("I would like to say Hello!")
}

setTimeout(() => { 
    sayHello()
},2000);

//console.log("chaicode");

for(let index = 0; index< 10; index++){
   // console.log(index);
}



//CLOSURE  -----> THEY ARE THE FUNCTIONS THAT THEY REMEMBER IN THE ENVIRONMENT IN WHICH THEY ARE CREATED  

function outer(){
    let counter = 4;
     return function(){
        counter++;
        return counter;
     }
} 
 let nike = outer();
 //console.log(nike());




 //PROMISES  -----------> the ability to inject something inside the function
 function fetchData(){
    return new Promise((resolve, reject) =>{
        setTimeout(() =>{
            let success = true;
            if(success){
               // resolve("Data fetched succesfully");
            }else{
               // reject("Error fetching data");
            }
        },3000);
    });
 }

 //let response = fetchData();
 //console.log(response);

 fetchData()
 .then((data)=> {
    console.log(data)
    return `aamin here`
 })
 .then((val)=>console.log(val))
 .catch((error)=> console.error(error));




 //PROTOTYPAL INHERITANCE
  function People(name){
    this.name = name;
  }

  People.prototype.greet = function(){
   // console.log(`Hello, my name is ${this.name}`);
  };

  //let Myname = new People("Anami");
  //Myname.greet();


  //THIS KEYWORD

  const person = {
    name:"arika",
    greet(){
        console.log(`Hi , I am ${this.name}`);
    },
  };

  //person.greet();  // calling the function

  //const greetFunction = person.greet;  //here we are trying to give the reference but the contect doesn't get transferred
  //greetFunction();

  //const boundGreet = person.greet.bind({name: "aamin"});
  //boundGreet();
 

  //ASYNC AWAIT
    function fetchUserData(){
      return new Promise((resolve, reject) =>{
         setTimeout(() => {
            resolve({name: "ameenn", url: "https://mywebsite.com" })
         },4000);
      })
    }

     async function getUserData(){
        try {
        // console.log("Fetching user data...");
         const userData = await fetchUserData();
       //  console.log("user data :", userData);
        } catch (error) {
         //console.log("error fetching user data",error);
        }
     }
     //getUserData();

     function fetchPostData(){
      return new Promise((resolve) =>{
         setTimeout(() =>{
            resolve("Post Data fetched")
         },2000);
      })
     }


    function fetchCommentData(){
      return new Promise((resolve) => {
         setTimeout(() =>{
            resolve("Comment data fetched,");
         },3000);
      });
    }

    async  function getBlogData(){
      try {
         console.log("Fetching blog data...");
         //const postData = await fetchPostData();
         //const commentData = await fetchCommentData();

         const [postData, commentData] = await Promise.all([
            fetchPostData(),
            fetchCommentData() 
         ]);
         // console.log("blog data :", postData);
         // console.log("comment data :", commentData);
         // console.log("fetch complete");
         
      } catch (error) {
        // console.error("Error fetching data", error )
      }
    }

   // getBlogData();



   //IIERATORS and GENERATORS

   function* numberGenerator(){
      yield 1;
      yield 2;
      yield 3;
}
    let gen = numberGenerator();
    let genTwo = numberGenerator();

   //  console.log(gen.next().value);
   //  console.log(gen.next().value);
   //  console.log(gen.next().value);
  
//EXPORT 

/*export function add(a,b){
   return a+b;
}

export function subtract(a,b){
   return a-b;
}

export default function multiply(a,b){
   return a*b;
}*/


//named export

function add(a,b){
   return a+b;
}

function subtract(a,b){
   return a-b;
}

function multiply(a,b){
   return a*b;
}

module.exports = {
   add,
   subtract,
   multiply,
};

/*The "Unpredictable Server" (Promises + Async Logic)
You won't always use fetch; sometimes you have to build your own asynchronous delays (like waiting for an animation to finish).

The Task: Write a function called pingServer() that returns a Promise.

The Logic: Inside the Promise, use setTimeout to wait 2 seconds. Then, use Math.random(). If the number is greater than 0.5, resolve the promise with the string "Server Responded". If it is less than 0.5, reject it with "Connection Timeout".

Bonus: Call this function and handle both the success and error states properly.*/

function pingServer(){
   return new Promise((resolve,reject) =>{
        setTimeout(()=>{
            const decimal = Math.random();
            if(decimal>0.5){
                resolve("Server Responded !!")
            }else{
                reject("Connection Timeout!!")
            }
        },2000);
        
    });
}
pingServer()
.then(result =>{
    console.log(result)
    
})
.catch(error =>{
    console.log('error')
}
)