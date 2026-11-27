//  array

const myArray = [0,1,2,3,4,5]

const superHeroes = ["soso", "kitty" ,  "spiderman"]

const myArray2 = new Array(3,5,8)

console.log(myArray[3]);   //3
console.log(myArray2[0]);

myArray.push(88)         //adds to the end
myArray.unshift(16)      //adds to the start
myArray.shift()          //removes first value
myArray.pop()            //removes last value
console.log(myArray);


console.log(myArray.includes(11));    //checks if 11 is there
console.log(myArray.indexOf(4));    //tells index
console.log(myArray);

const newArray = myArray.join()   //joins aaray and changes it into string youll see it when youll check the datatype of both aarays
console.log(myArray);
console.log(newArray);
console.log( typeof newArray);  //youll see type chnaged from array to string



console.log("A" , myArray);

const mys1 = myArray.slice(1,4)  //doesnt include 4th index ie; 4
console.log(mys1);
console.log("B" , myArray);


const mys2 = myArray.splice(1,4)   //includes 4th index ie;4
console.log("C" , myArray); 
console.log(mys2);

//difference b/w slice and splice is that splice manipulates the orig aaray and removes the sliced part from it whereas in slice method orig array satys intact


