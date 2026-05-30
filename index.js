const fs = require("fs");
const { Command } = require("commander");



const program = new Command();
const fileName = "todos.json";





function readTodos() {
  if (!fs.existsSync(fileName)) {
    fs.writeFileSync(fileName, "[]");
  }

  const data = fs.readFileSync(fileName, "utf-8");
  return JSON.parse(data);
}



function saveTodos(todos) {
  fs.writeFileSync(fileName, JSON.stringify(todos, null, 2));
}



function addTodo(title) {
  const todos = readTodos();

  let id = 1;
  if (todos.length > 0) {
    id = todos[todos.length - 1].id + 1;
  }

  const newTodo = {
    id: id,
    title: title,
    status: "to-do"
  };

  todos.push(newTodo);
  saveTodos(todos);

  console.log("Todo added successfully");
}



function listTodos(status) {
  let todos = readTodos();

  if (status) {
    todos = todos.filter((todo) => todo.status === status);
  }

  if (todos.length === 0) {
    console.log("No todos found");
    return;
  }

  todos.forEach((todo) => {
    console.log(`ID: ${todo.id}, Title: ${todo.title}, Status: ${todo.status}`);
  });
}



function editTodo(id, title, status) {
  const todos = readTodos();

  const todo = todos.find((item) => item.id == id);

  if (!todo) {
    console.log("Todo not found");
    return;
  }

  if (!title && !status) {
    console.log("Please enter title or status to edit");
    return;
  }

  if (title) {
    todo.title = title;
  }

  if (status) {
    if (status !== "to-do" && status !== "in progress" && status !== "done") {
      console.log("Invalid status");
      return;
    }

    todo.status = status;
  }

  saveTodos(todos);
  console.log("Todo updated successfully");
}



function deleteTodo(id) {
  const todos = readTodos();

  const newTodos = todos.filter((todo) => todo.id != id);

  if (todos.length === newTodos.length) {
    console.log("Todo not found");
    return;
  }

  saveTodos(newTodos);
  console.log("Todo deleted successfully");
}







program
  .command("add")
  .requiredOption("-t, --title <title>")
  .action((options) => {
    addTodo(options.title);
  });



program
  .command("list")
  .option("-s, --status <status>")
  .action((options) => {
    listTodos(options.status);
  });


 
program
  .command("edit")
  .requiredOption("-i, --id <id>")
  .option("-t, --title <title>")
  .option("-s, --status <status>")
  .action((options) => {
    editTodo(options.id, options.title, options.status);
  });




program
  .command("delete <id>")
  .action((id) => {
    deleteTodo(id);
  });


  
program.parse();