var btn = document.getElementById('btn')
var userTodo = document.getElementById('todo')
var AllTodos = document.getElementById('todos')
var Alldlt = document.getElementById('dltAll')

btn.addEventListener('click', function () {
    if(userTodo.value === ""){
        alert("Please enter a task")
        return
    }
AllTodos.innerHTML += `
  <li class="aliza7">
    <img src="pin.png" alt="icon">
    <span>${userTodo.value}</span>
    <button onclick='edtFunc(this)' class="aliza8">
        <img src="edit.png" width="15">
    </button>
    <button onclick='dltFunc(this)' class="aliza9">
        <img src="delete.png" width="15">
    </button>
  </li>`
  userTodo.value=""
})

function dltFunc(a){
   a.parentNode.remove()
}

function edtFunc(b){
     b.innerHTML= 'Update'
     var oldTxt = b.parentNode.querySelector("span").innerText
     var newText = prompt('Enter your new todo', oldTxt)
     if(newText){
        b.parentNode.querySelector("span").innerText = newText
     }
}

Alldlt.addEventListener('click', function(){
    AllTodos.innerHTML =''
})