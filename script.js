function addTask(){
    let newTask = document.createElement('li')
    let taskList = document.getElementById('taskList')
    taskList.appendChild(newTask)
    newTask.textContent = document.getElementById('inputTask').value 
    document.getElementById('inputTask').value =""
    deleteTask (newTask)
}
function deleteTask(task){
    let deletebtn = document.createElement('button')
    deletebtn.textContent = "Delete"
    task.appendChild(deletebtn)
    deletebtn.onclick = function(){
        task.remove()
    }
}