import { TodoCard } from "./components/TodoCard";

function App() {
  const todos: Todo[] = [
    { id: "0", name: "aaaa", done: false },
    { id: "1", name: "bbbb", done: false },
    { id: "2", name: "cccc", done: true },
    { id: "3", name: "dddd", done: false },
  ];

  return (
    <div>
      <div className="text-3xl">useOptimistic Todo App</div>
      <div className="py-2">
        <div className="flex gap-1">
          <input type="text" className="border" />
          <button className="border cursor-pointer">add</button>
        </div>
      </div>
      {todos.map((todo) => {
        return <TodoCard key={todo.id} todo={todo} />;
      })}
    </div>
  );
}

export default App;
