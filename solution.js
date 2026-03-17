	
//Task1    
document.getElementById("task1").innerText = "Changed using 'innerText'.";

//Task2 
document.getElementById("task2").innerHTML = "<button>Ok</button>";

//Task3 
document.body.style.backgroundColor = "#232323";

//Task4 
document.querySelectorAll(".item").forEach(item =>{
item.style.border = "2px solid black";
});

//Task5
document.getElementById("task5").href = "https://www.springboard.com/";

//Task6
document.getElementById("task6").value = "DOM Master";

//Task7
document.getElementById("task7").classList.add("new-class");

//Task8
const newButton = document.createElement("button");
newButton.innerText = "Ok";
document.getElementById("task8").appendChild(newButton);

//Task9
const task9Element = document.getElementById("task9");
task9Element.parentNode.removeChild(task9Element);
