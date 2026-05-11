function generateIncompleteTodo(todotTitle) {
    const listItem = document.createElement('li');
    // listItem.setAttribute('class',"item");
    listItem.classList.add("item");               //class add korar system

    const inputItem = document.createElement('input');
    inputItem.setAttribute("type","checkbox"); 
   

    const labelItem = document.createElement('label'); 
    labelItem.textContent= todotTitle;

    listItem.append(inputItem, labelItem);

    return listItem;
    
}

function generatecompleteTodo(todotTitle) {
    const listItem = document.createElement('li');
    // listItem.setAttribute('class',"item");
    listItem.classList.add("item");               //class add korar system

    

    const button = document.createElement('button');
    button.classList.add("delete");
    button.innerText="Delete";

    button.addEventListener("click",DeleteCompletedtask);
    

    listItem.append(todotTitle,"", button);

    return listItem;
    
}

function completeTask(e){
    const elementToRemove= e.target.parentNode;
    // const listElement = elementToRemove.parent;
    document.getElementById("items").removeChild(elementToRemove);

    // const todoTitle=document.querySelector("#new-task").value;

     const todoTitle=elementToRemove.querySelector("label").textContent;

    const completeTodoElement=generatecompleteTodo(todoTitle);
    document.querySelector(".complete-list ul").appendChild(completeTodoElement);
}

function DeleteCompletedtask(e){
    const elementToRemove= e.target.parentNode;
    document.getElementById("completeditems").removeChild(elementToRemove);
}

const addTodoForm=document.querySelector(".new-task-container");

addTodoForm.addEventListener("submit",(e)=>{
    e.preventDefault();

    const todoName=document.getElementById("new-task").value;

    const IncompleteTodoElement = generateIncompleteTodo(todoName);
    
    

    document.querySelector('#items').appendChild(IncompleteTodoElement);

    IncompleteTodoElement.querySelector("input").addEventListener("click",completeTask);

 
    

});

