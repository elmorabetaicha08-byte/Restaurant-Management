
import { useState } from "react";

export default function MyTasks() {
  const [tasks, setTasks] = useState([
    { id: 1, title: "Prepare the dining room", done: false },
    { id: 2, title: "Check the tables", done: true },
    { id: 3, title: "Prepare customer orders", done: false }
  ]);
  const [title, setTitle] = useState("");

  const addTask = (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    setTasks([...tasks, { id: Date.now(), title: title.trim(), done: false }]);
    setTitle("");
  };

  const toggleTask = (id) => {
    setTasks(tasks.map((task) => task.id === id ? { ...task, done: !task.done } : task));
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  return (
    <>
      <style>{`
        .tasks-page{color:#263d32}
        .tasks-header{margin-bottom:25px}
        .tasks-header h1{font-family:Georgia,serif;font-size:32px;margin:0 0 8px}
        .tasks-header p{color:#718078}
        .tasks-form{display:flex;gap:10px;margin-bottom:22px;background:white;padding:18px;border-radius:16px}
        .tasks-form input{flex:1;min-width:0;padding:13px;border:1px solid #ddd8cc;border-radius:10px;outline:none}
        .tasks-form button{background:#164b3b;color:white;border:0;border-radius:10px;padding:0 22px;cursor:pointer}
        .tasks-list{display:grid;gap:12px}
        .task-item{display:flex;align-items:center;gap:14px;background:white;padding:18px;border:1px solid #e8e4da;border-radius:14px}
        .task-item span{flex:1}
        .task-item .done{text-decoration:line-through;color:#9a9f99}
        .task-item button{border:0;background:#f9e9e5;color:#a33e2b;padding:9px 12px;border-radius:8px;cursor:pointer}
        .tasks-empty{background:white;padding:30px;text-align:center;border-radius:15px;color:#718078}
        @media(max-width:550px){.tasks-form{flex-direction:column}.tasks-form button{padding:13px}}
      `}</style>

      <div className="tasks-page">
        <div className="tasks-header">
          <h1>My Tasks</h1>
          <p>Organize and manage your daily work.</p>
        </div>

        <form className="tasks-form" onSubmit={addTask}>
          <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Enter a new task..." />
          <button type="submit">+ Add Task</button>
        </form>

        <div className="tasks-list">
          {tasks.length === 0 ? <div className="tasks-empty">No tasks available.</div> : tasks.map((task) => (
            <div className="task-item" key={task.id}>
              <input type="checkbox" checked={task.done} onChange={() => toggleTask(task.id)} />
              <span className={task.done ? "done" : ""}>{task.title}</span>
              <button onClick={() => deleteTask(task.id)}>Delete</button>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
