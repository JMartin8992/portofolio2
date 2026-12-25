console.log("Hello Joram");
// document.querySelector("h1").addEventlistener("click",);
let name = "Joram";
let year = 1;

console.log("Hello " + name + ", year " + year);

let price = 3000;
let quantity = 4;
price = 70000;
let total = price * quantity;

console.log("Total: " + total + "Ugx");

let score = 90;

if(score == 50) {
    console.log("FAIL");
}
else if(score == 80) {
    console.log("PASS");
}
else {
    console.log("Distiction");
}

for(let i = 1; i <= 7; i++){
    console.log("I am sorry Verah" );
}

const Student = [
    {names: "Joram", year: 1, course: "BSSE"},
    {names: "Verah", year: 2, course: "CS"}
]
console.log(Student.names);
Student.year = 2;
console.log(Student.year);

for(let i = 0; i < Student.length; i++){
    console.log(Student[i].names + ", year " + Student[i].year + ", doing " + Student[i].course);
}
document.querySelector("h1").textContent = "U are now in Light mode"

let button = document.getElementById("button");
let heading = document.querySelector("h1");
let body = document.querySelector("body");

button.addEventListener("click", function(){
 //   heading.classList.toggle("heading");
    
    const dark = body.classList.toggle("body");;
    
    if(dark === true){
        button.textContent = "Light Mode"
        heading.textContent = "U changed to darkmode";
    }
    else {
        button.textContent = "Dark Mode"
        heading.textContent = "U changed to lightmode";
    }
})

let input = document.getElementById("name-input");
let greetingBtn = document.getElementById("greeting-btn");
let greeting = document.getElementById("greeting");


greetingBtn.addEventListener("click", function(){
    if(input.value === ""){
        greeting.textContent = "Enter your name";
    }
    else {
        greeting.textContent = "Hello " + input.value;
    }
});

let list = document.getElementById("list");
let listBtn = document.getElementById("list-btn");
let removeBtn = document.getElementById("remove-btn");

//for(let i = 0; i < 50; i++){
    listBtn.addEventListener("click", function(){
        const newlist = document.createElement("li");
        newlist.textContent = "Verah";
        list.appendChild(newlist);
        newlist.style.color = "green";
        newlist.addEventListener("click", function () {
             newlist.remove();
        });
    })
    removeBtn.addEventListener("click", function(){
        const firstName = document.querySelector("#list li");
        firstName.remove();
    })

    const paintBtn = document.getElementById("paint-btn");

paintBtn.addEventListener("click", function () {
  const items = document.querySelectorAll("#list li");

  for (let i = 0; i < items.length; i++) {
    items[i].style.color = "red";
  }
});

input.addEventListener("keydown", function (event) {
  if (event.key === "Enter") {
    greetingBtn.click();
  }
});

//}