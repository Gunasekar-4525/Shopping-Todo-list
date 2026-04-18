// Define UI variables

const form = document.getElementById("item-form");
const input = document.getElementById("item-input");
const list = document.getElementById("item-list");


// Load all event listners

function loadEventListner() {
    // Default loading 
    form.addEventListener("submit", addTask);

    // event delegation 
    list.addEventListener("click", mark);

    // loadTasks();
}

loadEventListner();



// Function writing  


function addTask(e){
    e.preventDefault();

    if(input.value=== ""){
    alert("Please Enter Item");

}else{
        // create a element 
        const li = document.createElement("li");

        li.innerHTML=`
        <span>${input.value}</span>
        <div class="mark">
        <button class="marker" >✔</button>
        <button class="dlt" >❌</button>
        </div>`;

        // Append li into ul 
        list.appendChild(li);

        input.value = "";

        // const store = JSON.parse(localStorage.getItem("tasks"))
        // store.push(input.value);
        // localStorage.setItem("tasks", JSON.stringify(store));
    }
}


// event delegation 

function mark (e){

    // mark

    if(e.target.classList.contains("marker")){
            e.target.parentElement.parentElement.classList.toggle("strike");
    }

    // delete 

    if (e.target.classList.contains("dlt")){
            e.target.parentElement.parentElement.remove();
        }
    }


    // function loadTasks(){
    //     const store = JSON.parse(localStorage.getItem("tasks")) || [];

    //     store.foreach(function(task) {
    //         const li = document.createElement("li");
    //         li.innerHTML = `
    //         <span>${input.value}</span>
    //         <div class="mark">
    //             <button class="marker">✓</button>
    //             <button class="dlt">✗</button>
    //         </div>`;
    //         list.appendChild(li);
    //     });

    //     if(e,target.classList.contains("dlt")){
    //         const taskText = e.target.parentElement.parentElement.querySelector("span").innerText;

    //         e.target.parentElement.parentElement.remove();

    //         let store = JSON.parse(localStorage.getItem("tasks")) || [];
    //         store =store.filter(task => task !==taskText);
    //         localStorage.setItem("tasks", JSON.stringify(tasks));
    //     }
    // }