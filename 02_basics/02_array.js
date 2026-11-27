const marvelHeroes = ["thor", "ironman", "spiderman"]
const dcHeroes = ["superman", "flash", "batman"]

console.log(marvelHeroes);


const allHeroes = marvelHeroes.concat(dcHeroes)       //combines two arrays
console.log(allHeroes);

const allNewHeroes = [...marvelHeroes,...dcHeroes]       //spread operator...spreads elements and combines arrays like concat but we can combine more than two arrays unlike concat
console.log(allNewHeroes);


marvelHeroes.push(dcHeroes)       //stored dcHeroes as an another element in the marvelHeroes array
console.log(marvelHeroes);  


const anotherArray = [1, 2, 3, [4, 5, 6], 7, [8, 9, [10, 11]]]        //very confusing
const fixedAnotherArray = anotherArray.flat(Infinity)
console.log(fixedAnotherArray);


console.log(Array.isArray("komal"));     //false
console.log(Array.from("komal"));        //forms the array

let score1 = 100
let score2 = 200
let score3 = 300
console.log(Array.of(score1, score2, score3));     //Returns a new array from a set of elements

