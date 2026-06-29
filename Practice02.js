//Chained Logic: Take an array of numbers, square them, filter out values above 20, and sum the rest. (Hint: map().filter().reduce())
 const num01 = [34,56,12,36,5,13,19,29];
 const newNum = num01.map(num=>num**2).filter(num001 => num001>20).reduce((num,arr) => num + arr);
 //console.log(newNum);

//Array to Object: Convert [{id: 1, val: "A"}, {id: 2, val: "B"}] into {1: "A", 2: "B"}. (Hint: .reduce()—Very important)
const newList = [{id: 1, val: "A"}, {id: 2, val: "B"}];
const obj = newList.reduce((arr,item) => {
    arr[item.id] = item.val;         //// Use item.id as key, item.val as value
    return arr
},{});
//console.log(obj);


//Group By Category: Given a list of products, group them by category { "Electronics": [...], "Books": [...] }.

const categoryList = [
    {id:1,name:'Laptop',category:'Electronics',price:899},
    {id:2,name:'Novel',category:'Books',price:899},
    {id:3,name:'Gadget',category:'Electronics',price:899},
    {id:4,name:'Comic',category:'Books',price:899},
    {id:5,name:'Clip',category:'Ornaments',price:899},
    {id:6,name:'Smartphone',category:'Electronics',price:899},
    {id:7,name:'Magazine',category:'Books',price:899}
]

const categoriestoGroup = ['Electronics','Books']
const groupedresult = {};
categoryList.forEach(product =>{
    if(categoriestoGroup.includes(product.category)){

        if(!groupedresult[product.category]){
        groupedresult[product.category] = [];
        }
        groupedresult[product.category].push(product)
    }
});
console.log(groupedresult);
