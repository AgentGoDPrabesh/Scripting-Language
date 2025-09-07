let todos = [];

function handleAdd() {
    const inputEl = document.getElementById("item-input");
    const todoText = inputEl.value.trim();
    
    if (todoText === "") {
        return; // Don't add empty items
    }
    
    todos.push(todoText);
    inputEl.value = "";
    
    const listEl = document.querySelector('#todo-lists');
    listEl.innerHTML = todos.map(todo => 
        `<li>${todo}</li>`
    ).join('');
}

const togglerEl = document.getElementById("mode-toggler");
togglerEl.addEventListener("click", function(event){
    const isDarkMode = document.body.classList.contains("dark-mode");
    
    if(isDarkMode){
        document.body.setAttribute('class', 'light-mode');
        togglerEl.innerText = "Switch to dark mode";
    } else {
        document.body.setAttribute('class', 'dark-mode');
        togglerEl.innerText = "Switch to light mode";
    }
});

