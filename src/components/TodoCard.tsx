interface Props {
  todo: Todo;
}

export function TodoCard({ todo }: Props) {
  return (
    <div className="w-100 p-2 m-2 border flex justify-between">
      <div className="flex gap-2">
        <input type="checkbox" checked={todo.done} />
        <div>{todo.name}</div>
      </div>
      <div>
        <button className="cursor-pointer">delete</button>
      </div>
    </div>
  );
}
