interface Props {
  todo: Todo;
  deleteTodo: () => void;
}

export function TodoCard({ todo, deleteTodo }: Props) {
  return (
    <div className="w-100 p-2 m-2 border flex justify-between">
      <div className="flex gap-2">
        <input type="checkbox" checked={todo.done} readOnly />
        <div>{todo.name}</div>
      </div>
      <div>
        <button className="cursor-pointer" onClick={deleteTodo}>
          delete
        </button>
      </div>
    </div>
  );
}
