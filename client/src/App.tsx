import { useDispatch, useSelector } from "react-redux";
import FilterControls from "./components/FilterControls";
import TaskForm from "./components/TaskForm";
import TaskItem from "./components/TaskItem";
import { useEffect, useState } from "react";
import { deleteTask, getAllTask, postTask } from "./store/slice/taskSlice";

export interface Task {
  id: string;
  title: string;
  completed: boolean;
  priority: "low" | "medium" | "high";
}

const App = () => {
  // const [tasks, setTasks] = useState<Task[]>([]);
  const [error, setError] = useState("");
  const result = useSelector((data: any) => data.task.task);
  console.log(result);

  const dispatch: any = useDispatch();
  useEffect(() => {
    dispatch(getAllTask());
  }, []);
  const [filters, setFilters] = useState({
    status: "all",
    priority: "all",
    search: "",
  });

  const handleAdd = (title: string, priority: "low" | "medium" | "high") => {
    if (!title.trim()) {
      setError("Tên công việc không được phép để trống");
      return;
    }
    if (
      result.some(
        (item: Task) => item.title.toLowerCase() === title.toLowerCase()
      )
    ) {
      setError("Tên công việc không được phép trùng");
      return;
    }
    const newTask: Task = {
      id: Date.now().toString(),
      title,
      completed: false,
      priority,
    };
    dispatch(postTask(newTask));
  };

  const handleToggle = (id: string) => {
    // setTasks(
    //   tasks.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    // );
  };

  const handleDelete = (id: string) => {
    dispatch(deleteTask(id));
  };

  const filteredTasks = result.filter((t: Task) => {
    const matchStatus =
      filters.status === "all" ||
      (filters.status === "completed" && t.completed) ||
      (filters.status === "active" && !t.completed);

    const matchPriority =
      filters.priority === "all" || t.priority === filters.priority;

    const matchSearch = (t.title?.toLowerCase() || "").includes(
      filters.search?.toLowerCase() || ""
    );

    return matchStatus && matchPriority && matchSearch;
  });

  return (
    <div className="max-w-2xl mx-auto p-6 bg-gray-100 min-h-screen">
      <h1 className="text-2xl font-bold mb-6 text-center">📝 Task Manager</h1>
      <TaskForm onAdd={handleAdd} error={error} />
      <FilterControls
        status={filters.status}
        priority={filters.priority}
        search={filters.search}
        onStatusChange={(status) => setFilters({ ...filters, status })}
        onPriorityChange={(priority) => setFilters({ ...filters, priority })}
        onSearchChange={(search) => setFilters({ ...filters, search })}
      />
      <div>
        {filteredTasks.map((task: Task) => (
          <TaskItem
            key={task.id}
            {...task}
            onToggle={handleToggle}
            onDelete={handleDelete}
          />
        ))}
      </div>
    </div>
  );
};

export default App;
