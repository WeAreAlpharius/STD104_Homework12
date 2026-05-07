function greetUser(name = "Guest"){
    console.log(`Greeting ${name}`);
}

const user = {name: "Andrew",
    sayHi: function (){console.log(`Hi ${this.name}`);},
//    sayHello: () => {console.log(`Hello ${this.name}`);} //this refers to global scope
}

greetUser(user.name);

user.sayHi();
//user.sayHello();

for(;;){
    let i = 10;
    var j = 5;
    break;
}

//console.log(i);
console.log(j);