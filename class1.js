/*var let = 20
console.log(let)*/

const { elements } = require("chart.js")


/*let var = 100
console.log(var)*/

/*let str = 'abc'
    str = 'xyz'
    console.log(str)*/
    
/* const x = 50
 console.log(x)   
       x = 150
 console.log(x)*/
 
 
 /*let x = 100
 console.log(x)
 let x = 150
 console.log(x)*/

/*var str='abc'
 console.log(str)
     str='xyz'
 console.log(str)
 var str = 'pqr'
 console.log(str)*/


 /*let str = 'MNO'
 console.log(str)
  let str ='PQR'
  console.log(str)*/
  //console.log(55%62)


/*console.log(6**3)
//console.log(36**0.5)
console.log(5**3)*/

/*function Helpout(){
    console.log("hello sumi!")
}*/


/*function Sum(a,b){
    console.log(a+b)

}
 Sum(10,20)*/
//FUNCTION DECLARATION
 /*function Sum(a,b){
    let x = a+b
    return x
 }
 let result = Sum(10,20)
 console.log(result)*/

 /*let Sum = function(a,b){
    let x = a+b
    return x
 }*/


    // console.log(str)
    // var str = 'hello sumi!'
     

    //HOISTING
   
    /*let result = Sum(10,20)
    console.log(result)
   
    function Sum(a,b){
    let x = a+b
    return x
 }*/


    /*let sum = () => {
        console.log("hello sumi!")
    }
    sum()*/

    /*let add = (a,b) => {
        console.log(a+b)
        let x = a+b
        return x
    }

    let res = add(10,20)
    console.log(res)*/

    /*let sum = (a,b) => a+b
    let res = sum(10,20)
    console.log(res)*/

    /*let square = a => a*a
    let res = square(5)
    console.log(res)*/

//HIGH ORDER FUNCTION
    /*let url = "https://jsonplaceholder.typicode.com/posts"
    fetch(url)

    .then((res )=>{
        return res.json()
    } )


    .then((result)=> {
        console.log(result).mm 
        })

    .catch((error) => 
    console.log(error))    */



//MAP FUNCTION                 THE MAP FUNCTION RETURNS A NEW ARRAY WITH THE RESULTS OF CALLING A PROVIDED FUNCTION ON EVERY ELEMENT IN THE CALLING ARRAY
 /*let arr = [10,20,30,40,50]

 let result = arr.map((elements, index)=>{
    return elements+5})

    console.log(result)
*/


 //FOR EACH FUNCTION         THE FOR EACH FUNCTION EXECUTES A PROVIDED FUNCTION ONCE FOR EACH ARRAY ELEMENT   
    let arr1 = [10,29,30,41,50]
    arr1.forEach((elements)=>{
        console.log(elements)
    })

 //FILTER FUNCTION           it is used for checkking the condition of the array over the given one   
     let result01 = arr1.filter ((elements)=>{
        return elements%2 ==0;
    })

    console.log(result01)

    //REDUCE FUNCTION          it is used to reduce the array to a single value by executing a reducer function on each element of the array


    let arr2 = [1,2,3,4,5]
    arr2.reduce((initial, element)=>{
        initial = initial+element
        return initial  
    },0)  // 0 is the initial value of the initial variable 

    console.log(arr2)