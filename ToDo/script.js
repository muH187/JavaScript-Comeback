const input = document.getElementById("todoInput")
const button = document.getElementById("addBtn")
const ul = document.getElementById("todoList")
const paragraph = document.getElementById("emptyMessage")

button.addEventListener("click", () => {
    if(input.value === "") {
        alert("Please enter valid task")
    }

    if(ul === "") {
        paragraph.remove()
    } else if (ul !== "") {
        
    }

    
    let li = document.createElement("li")
    let deleteBtn = document.createElement("button")
    deleteBtn.textContent = "Delete Task"
    deleteBtn.style.cursor = "pointer"
    li.textContent = input.value
    ul.appendChild(li)
    li.appendChild(deleteBtn)

    deleteBtn.addEventListener("click", () => {
        li.remove()
    })

    input.value = ""
    

    
})