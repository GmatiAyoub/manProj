import { useState } from 'react';
export default function TaskList(){

const [tasks, setTasks] = useState([
  {
    id: 1,
    title: "Design Dashboard UI",
    category: "Design",
    priority: "High",

  },
  {
    id: 2,
    title: "Create Login Page",
    category: "Development",
    priority: "Medium",
  },
  {
    id: 3,
    title: "Fix Sidebar Responsive",
    category: "Development",
    priority: "Low",
  },
  {
    id: 4,
    title: "Write Project Documentation",
    category: "Documentation",
    priority: "Low",
  },
]);
const [title , setTitle] = useState("");
const [priority , setPriority] = useState("Medium");
const [filtre , setFiltre] = useState("All");
 function addTask(){
    if(title.trim() === "")return;
    const newTask ={
      id:Date.now(),
      title:title,
      category:"General",
      priority:priority,
    };

    setTasks([...taks,newtask]);
    setTitle("");
    setPriority("Meduim");
  }
  function filteredTasks = tasks.filter((task)=>{
    if (filter === "All)")
  })
    return(
        <div className="bg-amber-50 p-4 rounded-lg shadow-md">
            <h2 className="text-xl font-semibold mb-4">Task List</h2>
            Recent Tasks
            <div className="overflow-x-auto">
                {tasks.map((task) => (
                    <div key={task.id} className="flex-shrink-0 w-64 p-4 bg-white rounded-lg shadow">
                <div><h3 className="font-semibold">{task.title}</h3>
                <p className="text-sm text-gray-500">{task.category}</p>
                </div>
                <span className={`px-2 py-1 rounded-full text-xs font-semibold ${task.priority === "High" ? "bg-red-100 text-red-800" : task.priority === "Medium" ? "bg-yellow-100 text-yellow-800" : "bg-gray-100 text-gray-800"}`}>
                    {task.priority}
                </span>
            </div>
                ))}
            </div>
        </div>
    );
}