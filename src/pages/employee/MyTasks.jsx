import { useState } from "react";
import {
  FiPlus,
  FiTrash2,
  FiCheckCircle,
  FiClock,
  FiList,
  FiClipboard
} from "react-icons/fi";

export default function MyTasks() {
  const [tasks, setTasks] = useState([
    { id: 1, title: "Prepare the dining room", done: false },
    { id: 2, title: "Check the tables", done: true },
    { id: 3, title: "Prepare customer orders", done: false }
  ]);

  const [title, setTitle] = useState("");

  const completedTasks = tasks.filter((task) => task.done).length;
  const pendingTasks = tasks.filter((task) => !task.done).length;

  const progress = tasks.length === 0
    ? 0
    : Math.round((completedTasks / tasks.length) * 100);

  const addTask = (e) => {
    e.preventDefault();

    if (!title.trim()) return;

    setTasks([
      ...tasks,
      {
        id: Date.now(),
        title: title.trim(),
        done: false
      }
    ]);

    setTitle("");
  };

  const toggleTask = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id
          ? { ...task, done: !task.done }
          : task
      )
    );
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  return (
    <>
      <style>{`
        .tasks-page {
          color: #263d32;
          font-family: 'DM Sans', Arial, sans-serif;
        }

        .tasks-hero {
          background: linear-gradient(115deg, #102e26, #1e5545);
          padding: 35px;
          border-radius: 22px;
          color: white;
          margin-bottom: 28px;
          position: relative;
          overflow: hidden;
        }

        .tasks-hero::after {
          content: "";
          position: absolute;
          width: 200px;
          height: 200px;
          border: 1px solid rgba(255,255,255,.13);
          border-radius: 50%;
          right: 35px;
          top: -100px;
          box-shadow: 0 0 0 30px rgba(255,255,255,.035),
                      0 0 0 60px rgba(255,255,255,.025);
        }

        .tasks-hero-content {
          position: relative;
          z-index: 1;
        }

        .tasks-eyebrow {
          color: #d5b990;
          font-size: 11px;
          letter-spacing: 2px;
          font-weight: 700;
          text-transform: uppercase;
          margin-bottom: 13px;
        }

        .tasks-hero h1 {
          color: #ffffff;
          font-family: Georgia, serif;
          font-size: 33px;
          margin: 0 0 10px;
        }

        .tasks-hero p {
          color: #d6e4dc;
          font-size: 14px;
          margin: 0;
        }

        .tasks-stats {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 17px;
          margin-bottom: 28px;
        }

        .tasks-stat {
          background: white;
          border: 1px solid #eae7df;
          border-radius: 17px;
          padding: 22px;
          display: flex;
          align-items: center;
          gap: 15px;
        }

        .tasks-stat-icon {
          width: 48px;
          height: 48px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 14px;
          font-size: 22px;
          flex-shrink: 0;
        }

        .tasks-stat span {
          color: #89958d;
          font-size: 12px;
        }

        .tasks-stat h2 {
          color: #173f35;
          font-size: 27px;
          margin: 5px 0 0;
        }

        .tasks-progress {
          background: white;
          border: 1px solid #eae7df;
          padding: 23px;
          border-radius: 17px;
          margin-bottom: 28px;
        }

        .tasks-progress-top {
          display: flex;
          justify-content: space-between;
          gap: 10px;
          margin-bottom: 14px;
        }

        .tasks-progress-top strong {
          color: #173f35;
          font-size: 14px;
        }

        .tasks-progress-top span {
          color: #2e6f73;
          font-weight: 700;
          font-size: 13px;
        }

        .tasks-progress-bar {
          height: 9px;
          background: #edf0ec;
          border-radius: 20px;
          overflow: hidden;
        }

        .tasks-progress-fill {
          height: 100%;
          background: linear-gradient(90deg, #173f35, #5c9980);
          border-radius: 20px;
          transition: width .3s;
        }

        .tasks-section-title {
          font-family: Georgia, serif;
          font-size: 23px;
          color: #173f35;
          margin: 0 0 17px;
        }

        .tasks-form {
          display: flex;
          gap: 12px;
          background: white;
          border: 1px solid #eae7df;
          padding: 17px;
          border-radius: 17px;
          margin-bottom: 22px;
        }

        .tasks-form input {
          flex: 1;
          min-width: 0;
          padding: 13px 15px;
          border: 1px solid #e2e1d9;
          border-radius: 10px;
          outline: none;
          font-size: 13px;
          color: #263d32;
        }

        .tasks-form input:focus {
          border-color: #2e6f73;
        }

        .tasks-form button {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          background: #173f35;
          color: white;
          border: 0;
          border-radius: 10px;
          padding: 0 21px;
          font-weight: 600;
          cursor: pointer;
          transition: .2s;
        }

        .tasks-form button:hover {
          background: #285548;
        }

        .tasks-list {
          display: grid;
          gap: 12px;
        }

        .task-item {
          display: flex;
          align-items: center;
          gap: 15px;
          background: white;
          border: 1px solid #eae7df;
          border-radius: 15px;
          padding: 18px 20px;
          transition: .2s;
        }

        .task-item:hover {
          border-color: #b8ccc0;
          box-shadow: 0 6px 18px rgba(23,63,53,.05);
        }

        .task-checkbox {
          width: 19px;
          height: 19px;
          accent-color: #173f35;
          cursor: pointer;
          flex-shrink: 0;
        }

        .task-text {
          flex: 1;
          font-size: 14px;
          color: #263d32;
          font-weight: 500;
        }

        .task-text.done {
          text-decoration: line-through;
          color: #9a9f99;
        }

        .task-status {
          font-size: 10px;
          padding: 6px 10px;
          border-radius: 20px;
          font-weight: 700;
          white-space: nowrap;
        }

        .task-status.completed {
          background: #e8f3eb;
          color: #34734b;
        }

        .task-status.pending {
          background: #f9eee5;
          color: #b76a2c;
        }

        .task-delete {
          border: 0;
          background: #fff0ed;
          color: #b94a48;
          width: 35px;
          height: 35px;
          border-radius: 9px;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: .2s;
        }

        .task-delete:hover {
          background: #b94a48;
          color: white;
        }

        .tasks-empty {
          background: white;
          border: 1px dashed #d9ded7;
          padding: 45px 20px;
          text-align: center;
          border-radius: 17px;
          color: #89958d;
        }

        .tasks-empty svg {
          font-size: 35px;
          color: #9caf9f;
          margin-bottom: 12px;
        }

        .tasks-empty h3 {
          color: #173f35;
          margin: 0 0 7px;
          font-family: Georgia, serif;
        }

        @media(max-width: 850px) {
          .tasks-stats {
            grid-template-columns: 1fr;
          }
        }

        @media(max-width: 550px) {
          .tasks-hero {
            padding: 25px;
          }

          .tasks-hero h1 {
            font-size: 26px;
          }

          .tasks-form {
            flex-direction: column;
          }

          .tasks-form button {
            padding: 13px;
          }

          .task-item {
            gap: 9px;
            padding: 14px 10px;
          }

          .task-status {
            display: none;
          }
        }
      `}</style>

      <div className="tasks-page">

        <section className="tasks-hero">
          <div className="tasks-hero-content">
            <div className="tasks-eyebrow">Employee Workspace</div>
            <h1>My Tasks</h1>
            <p>
              Stay organized and keep track of your daily activities.
            </p>
          </div>
        </section>

        <div className="tasks-stats">

          <div className="tasks-stat">
            <div className="tasks-stat-icon" style={{ background: "#E6F1EF", color: "#2E6F73" }}>
              <FiList />
            </div>
            <div>
              <span>Total Tasks</span>
              <h2>{tasks.length}</h2>
            </div>
          </div>

          <div className="tasks-stat">
            <div className="tasks-stat-icon" style={{ background: "#EDF2E9", color: "#647B55" }}>
              <FiCheckCircle />
            </div>
            <div>
              <span>Completed</span>
              <h2>{completedTasks}</h2>
            </div>
          </div>

          <div className="tasks-stat">
            <div className="tasks-stat-icon" style={{ background: "#F9EEE5", color: "#C6601F" }}>
              <FiClock />
            </div>
            <div>
              <span>Pending</span>
              <h2>{pendingTasks}</h2>
            </div>
          </div>

        </div>

        <div className="tasks-progress">
          <div className="tasks-progress-top">
            <strong>Task Completion</strong>
            <span>{progress}% completed</span>
          </div>

          <div className="tasks-progress-bar">
            <div
              className="tasks-progress-fill"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        <h2 className="tasks-section-title">Manage Your Tasks</h2>

        <form className="tasks-form" onSubmit={addTask}>
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="What do you need to do?"
          />

          <button type="submit">
            <FiPlus />
            Add Task
          </button>
        </form>

        <div className="tasks-list">

          {tasks.length === 0 ? (
            <div className="tasks-empty">
              <FiClipboard />
              <h3>No tasks available</h3>
              <p>Add your first task to get started.</p>
            </div>
          ) : (
            tasks.map((task) => (
              <div className="task-item" key={task.id}>

                <input
                  className="task-checkbox"
                  type="checkbox"
                  checked={task.done}
                  onChange={() => toggleTask(task.id)}
                />

                <span className={`task-text ${task.done ? "done" : ""}`}>
                  {task.title}
                </span>

                <span className={`task-status ${task.done ? "completed" : "pending"}`}>
                  {task.done ? "Completed" : "Pending"}
                </span>

                <button
                  type="button"
                  className="task-delete"
                  onClick={() => deleteTask(task.id)}
                  title="Delete task"
                >
                  <FiTrash2 />
                </button>

              </div>
            ))
          )}

        </div>
      </div>
    </>
  );
}
