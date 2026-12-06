//const tinderUser = new Object()    //singleton object
  const tinderUser = {}              //non singleton user

tinderUser.id = "123abc"
tinderUser.name = "komo"
tinderUser.age = 20
tinderUser.isLoggedIn = false

console.log(tinderUser);

const regularUser = {
    email: "some@gmail.com" ,
    fullName: {
        userFullName:{
            firstname: "komal" ,
            lastname: "kapri"
        }
    }
}

console.log(regularUser);


const obj1 = {1: "a", 2: "a"}
const obj2 = {3: "c", 4: "d"}

const obj3 = Object.assign({}obj1, obj2)
console.log(obj3);
