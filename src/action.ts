export async function addTodoAction(todo: Todo) {
  await new Promise((res) => setTimeout(res, 2000));
  console.log("completed");
  return todo;
}

export async function deleteTodoAction(todo: Todo) {
  await new Promise((res) => setTimeout(res, 2000));
  console.log("completed");
  return todo;
}
