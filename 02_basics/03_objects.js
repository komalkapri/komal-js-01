// singleton



//object literals
const JsUser = {
    name: "komal" ,
    age: 20 ,
    location: "uttrakhand" ,
    email: "komalkapri156@gmail.com" ,
    isLoggedIn: false ,
    lastLoginDays: ["monday", "thursday"]
              }
 
console.log(JsUser.lastLoginDays);
console.log(JsUser["age"]);           //better way to access

JsUser.email = "kosoko@16.com"        //changed the email
console.log(JsUser);

 Object.freeze(JsUser)                 // can not change values now after we froze 

JsUser.email = "kokokoko@gmail.com"
console.log(JsUser);                //email is the same before we froze JsUser

JsUser.greeting = function(){ 

    console.log("hello Js user");
         
              } 
console.log(JsUser.greeting);           //output is undefined
console.log(JsUser.greeting());        //error aega isse uske liye vo freeze kara tha pehle use unfreeze karo


JsUser.greetingTwo = function(){

      console.log(`Hello JS user , ${this.name}`);
      
          }
console.log(JsUser.greetingTwo());
