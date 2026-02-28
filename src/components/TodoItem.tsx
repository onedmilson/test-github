import type { Todo } from "../App";

interface TodoItemProps {
  todo: Todo;
  onToggle: (id: number) => void;
  onDelete: (id: number) => void;
}

export default function TodoItem({
  todo,
  onToggle,
  onDelete,
}: TodoItemProps) {
  return (
    <div className="flex items-center justify-between bg-gray-50 px-4 py-3 rounded-xl shadow-sm">
      <span
        onClick={() => onToggle(todo.id)}
        className={`cursor-pointer flex-1 ${
          todo.completed
            ? "line-through text-gray-400"
            : "text-gray-700"
        }`}
      >
        {todo.text}
      </span>

      <button
        onClick={() => onDelete(todo.id)}
        className="ml-4 text-red-500 hover:text-red-700 transition"
      >
        ✕
      </button>
    </div>
  );
}