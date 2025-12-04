document.addEventListener("DOMContentLoaded", function(){
    //Отримуємо посилання на  елементи сторінки
    const taskInput = document.getElementById("taskInput");
    const categorySelect = document.getElementById("categorySelect");
    const TaskButton = document.getElementById("TaskButton");
    const taskList = document.getElementById("taskList");
    const MotivationButton = document.getElementById("MotivationButton");
    const MotivationText = document.getElementById("MotivationText");
    TaskButton.addEventListener("click", function(){
        const task = taskInput.value.trim();
        const category = categorySelect.value;
        if (task === "") {
            alert("Por favor, escribe una tarea.");
            return;
        }
        const li = document.createElement("li");
        li.textContent = `🔹 ${task} (${category})`;
        const completeButton = document.createElement("button");
        completeButton.textContent = "✔️ Done";
        completeButton.classList.add("CompleteButton");
        completeButton.addEventListener("click", function() {
            li.classList.toggle("completed");
        });
        const deleteButton = document.createElement("button"); // Кнопка видалення
        deleteButton.textContent = "❌";
        deleteButton.addEventListener("click", function(){
            taskList.removeChild(li);
        });
        li.appendChild(completeButton);
        li.appendChild(deleteButton);
        taskList.appendChild(li);
        taskInput.value = "";
    });
    taskList.addEventListener("click", function(event){
        if (event.target.tagName === "LI") {
            event.target.classList.toggle("completed");
        }
    });
    MotivationButton.addEventListener("click", function(){
        MotivationText.textContent = "Cargando consejo...";
        fetch("https://api.adviceslip.com/advice")
            .then(response => response.json())
            .then(data => {
                MotivationText.textContent = data.slip.advice;
            })
            .catch(error =>{
                MotivationText.textContent = "No se pudo obtener un consejo, inténtalo de nuevo."; // Помилка
                MotivationText.style.color = "red";
            });
    });
});
