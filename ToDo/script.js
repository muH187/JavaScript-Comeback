const input = document.getElementById("todoInput")
const button = document.getElementById("addBtn")
const ul = document.getElementById("todoList")
const paragraph = document.getElementById("emptyMessage")

button.addEventListener("click", () => {
    if(input.value === "") {
        alert("Please enter valid task")
    } else if ( input.value !== "") {
        paragraph.remove()
        let li = document.createElement("li")
        li.textContent = input.value
        ul.appendChild(li)

        input.value = ""
    }

    
})