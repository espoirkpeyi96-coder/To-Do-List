const input = document.querySelector("#taskinput");
const button = document.querySelector("#btnadd");
const list = document.querySelector("#list");

button.addEventListener("click",addTask);
function addTask(){
  const task = input.value.trim();
  if (task==="") {
    return;
  }
 
  const li = document.createElement("li");
  li.textContent = task ;

  const del = document.createElement("span");
  del.textContent = "❌Supprimer";
  del.classList.add("delete");
  del.addEventListener("click", function () {
    li.remove();
  });

  li.appendChild(del);
  list.appendChild(li);
  input.Value = "";
}
