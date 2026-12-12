const input = document.getElementById("todoInput")
const button = document.getElementById("addBtn")
const ul = document.getElementById("todoList")
const paragraph = document.getElementById("emptyMessage")

button.addEventListener("click", () => {
    if(input.value.trim() === "") {
        alert("Please enter valid task")
        return
    }
    
    let li = document.createElement("li")
    let deleteBtn = document.createElement("button")
    deleteBtn.textContent = "Delete Task"
    deleteBtn.style.cursor = "pointer"
    li.textContent = input.value
    ul.appendChild(li)
    li.appendChild(deleteBtn)

    deleteBtn.addEventListener("click", (event) => {
        event.stopPropagation()
        li.remove()
        if (ul.children.length === 0) {
        paragraph.style.display = "block"
    }
    })

    li.addEventListener("click", () => {
        li.classList.toggle("completed")
        
    })

    if(ul.children.length === 1) {
        paragraph.style.display = "none"
    } 

    input.value = ""
        
})