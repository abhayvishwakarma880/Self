let todoList = [
  {
    item: 'buy milk', 
    dueDate: '18/10/2024'
  },
   {
    item: 'goto collage', 
    dueDate: '18/10/2024'}
];
displayItems();
function addtodo() {
  let inputElement = document.querySelector('#todo-input');
  let dateElement = document.querySelector('#todo-date');
  let todoItem = inputElement.value;
  let todoDate = dateElement.value;
  todoList.push({item: todoItem, dueDate: todoDate});
  inputElement.value='';
  dateElement.value='';

  displayItems();
}

function displayItems() {
  let containerElement = document.querySelector('.todo-container');
  let newHtml = '';
  // displayElement.innerText = '';
  for( let i = 0; i < todoList.length; i++){
    let item = todoList[i].item;
    let duedate = todoList[i].dueDate;
    // let {item, dueDate} = todoList[i];
    newHtml += `
    <span>${item}</span>
    <span>${duedate}</span>
    <button class="delete-btn" onclick="todoList.splice(${i},1);
    displayItems();">Delete</button>
    `;
  }
  containerElement.innerHTML = newHtml;
  
}
