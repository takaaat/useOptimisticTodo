import { startTransition, useOptimistic, useState } from "react";
import { TodoCard } from "./components/TodoCard";
import { addTodoAction, deleteTodoAction } from "./action";

type Action = { type: "add"; todo: Todo } | { type: "delete"; todo: Todo };

function App() {
  const [todos, setTodos] = useState<Todo[]>([
    { id: "0", name: "aaaa", done: false },
    { id: "1", name: "bbbb", done: false },
    { id: "2", name: "cccc", done: true },
    { id: "3", name: "dddd", done: false },
  ]);

  const [optimisticTodos, setOptimisticTodos] = useOptimistic(
    todos,
    (state: Todo[], action: Action) => {
      if (action.type === "add") {
        return [...state, action.todo];
      }
      if (action.type === "delete") {
        return state.filter((todo) => todo.id !== action.todo.id);
      }
      return state;
    }
  );

  async function deleteTodo(todoToDelete: Todo) {
    startTransition(async () => {
      setOptimisticTodos({ type: "delete", todo: todoToDelete });
      await deleteTodoAction(todoToDelete);
      setTodos((prevTodos) =>
        prevTodos.filter((todo) => todo.id !== todoToDelete.id)
      );
    });
  }

  const [textarea, setTextarea] = useState<string>("");

  return (
    <div>
      <div className="text-3xl">useOptimistic Todo App</div>
      <div className="py-2">
        <div className="flex gap-1">
          <input
            type="text"
            className="border"
            value={textarea}
            onChange={(e) => {
              setTextarea(e.target.value);
            }}
          />
          <button
            className="border cursor-pointer"
            onClick={async () => {
              const uuid = self.crypto.randomUUID();
              const newTodo: Todo = {
                id: uuid,
                name: textarea,
                done: false,
              };
              startTransition(async () => {
                setOptimisticTodos({ type: "add", todo: newTodo }); // optimis
                const todo = await addTodoAction(newTodo);
                setTodos((prevTodos) => [...prevTodos, todo]);
              });
              setTextarea("");
            }}
          >
            add
          </button>
        </div>
      </div>
      {optimisticTodos.map((todo) => {
        return (
          <TodoCard
            key={todo.id}
            todo={todo}
            deleteTodo={() => deleteTodo(todo)}
          />
        );
      })}
    </div>
  );
}

export default App;
