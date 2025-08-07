// # javascript and classes 
// # OOP
// ## object

// _ collectionof properties and methods
// _ toLowerCase 

// ## why use OOP

// ## parts of OOP
// object literal

// _constructer function
// _Prototypes
// _Classes
// _ instanceof(new)

// ## 4 pillars
// abstraction
// Encapsulation
// inheritance
// polymorphism


const userObj  = {
    username:"developer",
    loginCount: 8,
    signedIn:true,

    getUserDetails: function(){
        // console.log("Got user datails for database");
        // console.log(`username: ${this.username}`);
        console.log(this);
        
        
    }

}
console.log(userObj.username);
// console.log(user.getUserDetails());
//  console.log(this);


function user(username, loginCount, isLoggedIn) {
    this.username = username;
    this.loginCount = loginCount;
    this.isLoggedIn = isLoggedIn;


    this.greeting = function(){
        console.log(`Welcome ${this.username}`);
        
    }


    return this

}

const userone = new user ("hitesh", 12, true);
const usertwo = new user ("chaiourcode", 11, false);
console.log(userone.constructor04);
console.log(usertwo);

        
