 import React, { useCallback, useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import useFetch from "../hooks/useFetch";
import Loader from "./utils/Loader";
import Tooltip from "./utils/Tooltip";

const Tasks = () => {
  const authState = useSelector((state) => state.authReducer);

  const [tasks, setTasks] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");

  const [fetchData, { loading }] = useFetch();

  const fetchTasks = useCallback(() => {
    const config = {
      url: "/tasks",
      method: "get",
      headers: {
        Authorization: authState.token,
      },
    };

    fetchData(config, { showSuccessToast: false }).then((data) => {
      setTasks(data.tasks || []);
    });
  }, [authState.token, fetchData]);

  useEffect(() => {
    if (!authState.isLoggedIn) return;

    fetchTasks();
  }, [authState.isLoggedIn, fetchTasks]);

  const handleDelete = (id) => {
    const config = {
      url: `/tasks/${id}`,
      method: "delete",
      headers: {
        Authorization: authState.token,
      },
    };

    fetchData(config).then(() => fetchTasks());
  };

  const filteredTasks = tasks.filter((task) => {
    const search = searchTerm.toLowerCase();

    return (
      task.title?.toLowerCase().includes(search) ||
      task.description?.toLowerCase().includes(search) ||
      task.category?.toLowerCase().includes(search)
    );
  });

  const completedCount = tasks.filter(
    (task) => task.status === "Completed"
  ).length;

  const pendingCount = tasks.filter(
    (task) => task.status !== "Completed"
  ).length;

  return (
    <div className="bg-slate-100 min-h-screen py-8">

      <div className="max-w-5xl mx-auto px-4">

        {/* Header */}

        <div className="bg-gradient-to-r from-slate-900 to-slate-700 rounded-2xl shadow-xl text-white p-8 mb-8">

          <h1 className="text-4xl font-bold">
            👋 Welcome, {authState.user?.name || "User"}
          </h1>

          <p className="text-gray-300 mt-2">
            Organize your work with <b>TaskFlow Pro</b>
          </p>

        </div>

        {/* Dashboard */}

        <div className="grid md:grid-cols-3 gap-5 mb-8">

          <div className="bg-blue-600 rounded-xl text-white p-6 shadow-lg">
            <h3 className="text-lg">Total Tasks</h3>
            <h1 className="text-4xl font-bold mt-3">
              {tasks.length}
            </h1>
          </div>

          <div className="bg-green-600 rounded-xl text-white p-6 shadow-lg">
            <h3 className="text-lg">Completed</h3>
            <h1 className="text-4xl font-bold mt-3">
              {completedCount}
            </h1>
          </div>

          <div className="bg-red-600 rounded-xl text-white p-6 shadow-lg">
            <h3 className="text-lg">Pending</h3>
            <h1 className="text-4xl font-bold mt-3">
              {pendingCount}
            </h1>
          </div>

        </div>

        {/* Search */}

        <input
          type="text"
          placeholder="🔍 Search tasks..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full mb-6 px-5 py-3 rounded-xl border border-gray-300 shadow-sm focus:ring-2 focus:ring-blue-500 outline-none"
        />

        {/* Add Task */}

        <div className="mb-6">

          <Link
            to="/tasks/add"
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-semibold shadow"
          >
            ➕ New Task
          </Link>

        </div>

        {loading ? (
          <Loader />
        ) : filteredTasks.length === 0 ? (

          <div className="bg-white rounded-xl shadow-lg p-10 text-center">

            <h2 className="text-2xl font-bold mb-3">

              No Tasks Found

            </h2>

            <p className="text-gray-500">

              Create your first task.

            </p>

          </div>

        ) : (

          filteredTasks.map((task, index) => (

            <div
              key={task._id}
              className="bg-white rounded-2xl shadow-lg p-6 mb-6 border-l-[8px] border-blue-600"
            >

              <div className="flex items-center">

                <div>

                  <h2 className="text-xl font-bold text-slate-800">

                    📌 {task.title}

                  </h2>

                  <p className="text-sm text-gray-500">

                    Task #{index + 1}

                  </p>

                </div>

                <span
                  className={`ml-auto px-4 py-1 rounded-full text-sm font-semibold ${
                    task.status === "Completed"
                      ? "bg-green-100 text-green-700"
                      : task.status === "In Progress"
                      ? "bg-blue-100 text-blue-700"
                      : "bg-yellow-100 text-yellow-700"
                  }`}
                >
                  {task.status}
                </span>

              </div>

              <p className="mt-5 text-gray-600 whitespace-pre-wrap">

                {task.description}

              </p>

              <div className="flex flex-wrap gap-3 mt-5">

                <span
                  className={`px-3 py-1 rounded-full text-xs font-semibold ${
                    task.priority === "High"
                      ? "bg-red-100 text-red-700"
                      : task.priority === "Medium"
                      ? "bg-yellow-100 text-yellow-700"
                      : "bg-green-100 text-green-700"
                  }`}
                >
                  🔥 {task.priority}
                </span>

                <span className="bg-purple-100 text-purple-700 px-3 py-1 rounded-full text-xs font-semibold">
                  📂 {task.category}
                </span>

                {task.dueDate && (
                  <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-xs font-semibold">
                    📅{" "}
                    {new Date(task.dueDate).toLocaleDateString()}
                  </span>
                )}

              </div>

              <div className="flex justify-end gap-3 mt-6">

                <Tooltip text="Edit Task" position="top">

                  <Link
                    to={`/tasks/${task._id}`}
                    className="bg-green-600 hover:bg-green-700 text-white px-5 py-2 rounded-lg"
                  >
                    ✏ Edit
                  </Link>

                </Tooltip>

                <Tooltip text="Delete Task" position="top">

                  <button
                    onClick={() => handleDelete(task._id)}
                    className="bg-red-600 hover:bg-red-700 text-white px-5 py-2 rounded-lg"
                  >
                    🗑 Delete
                  </button>

                </Tooltip>

              </div>

            </div>

          ))
        )}

      </div>

    </div>
  );
};

export default Tasks;