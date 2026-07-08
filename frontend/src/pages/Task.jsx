 import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";

import Input, {
  Textarea,
  Select,
  DateInput,
} from "../components/utils/Input";

import Loader from "../components/utils/Loader";
import useFetch from "../hooks/useFetch";
import MainLayout from "../layouts/MainLayout";
import validateManyFields from "../validations";

const Task = () => {
  const authState = useSelector((state) => state.authReducer);

  const navigate = useNavigate();

  const [fetchData, { loading }] = useFetch();

  const { taskId } = useParams();

  const mode = taskId ? "update" : "add";

  const [task, setTask] = useState(null);

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    priority: "Medium",
    status: "Pending",
    category: "Personal",
    dueDate: "",
  });

  const [formErrors, setFormErrors] = useState({});

  useEffect(() => {
    document.title =
      mode === "add"
        ? "Create Task | TaskFlow Pro"
        : "Update Task | TaskFlow Pro";
  }, [mode]);

  useEffect(() => {
    if (mode !== "update") return;

    const config = {
      url: `/tasks/${taskId}`,
      method: "get",
      headers: {
        Authorization: authState.token,
      },
    };

    fetchData(config, { showSuccessToast: false }).then((data) => {
      setTask(data.task);

      setFormData({
        title: data.task.title || "",
        description: data.task.description || "",
        priority: data.task.priority || "Medium",
        status: data.task.status || "Pending",
        category: data.task.category || "Personal",
        dueDate: data.task.dueDate
          ? data.task.dueDate.substring(0, 10)
          : "",
      });
    });
  }, [mode, authState, taskId, fetchData]);

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleReset = () => {
    if (!task) return;

    setFormData({
      title: task.title,
      description: task.description,
      priority: task.priority,
      status: task.status,
      category: task.category,
      dueDate: task.dueDate
        ? task.dueDate.substring(0, 10)
        : "",
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const errors = validateManyFields("task", formData);

    setFormErrors({});

    if (errors.length > 0) {
      setFormErrors(
        errors.reduce(
          (acc, cur) => ({
            ...acc,
            [cur.field]: cur.err,
          }),
          {}
        )
      );

      return;
    }

    const config = {
      url:
        mode === "add"
          ? "/tasks"
          : `/tasks/${taskId}`,

      method:
        mode === "add"
          ? "post"
          : "put",

      data: formData,

      headers: {
        Authorization: authState.token,
      },
    };

    fetchData(config).then(() => {
      navigate("/");
    });
  };

  const fieldError = (field) => (
    <p
      className={`text-red-500 text-sm mt-2 ${
        formErrors[field] ? "block" : "hidden"
      }`}
    >
      {formErrors[field]}
    </p>
  );

  return (
    <MainLayout>
      <div className="min-h-screen bg-slate-100 py-10 px-4">

        <form
          onSubmit={handleSubmit}
          className="max-w-4xl mx-auto bg-white rounded-3xl shadow-xl p-8"
        >

          {loading ? (
            <Loader />
          ) : (
            <>

              {/* Header */}

              <div className="mb-10 text-center">

                <h1 className="text-4xl font-bold text-slate-800">

                  {mode === "add"
                    ? "🚀 Create New Task"
                    : "✏ Update Task"}

                </h1>

                <p className="text-gray-500 mt-3">

                  Stay organized. Stay productive.

                </p>

              </div>

              {/* Title */}

              <div className="mb-6">

                <label className="font-semibold">

                  Task Title

                </label>

                <Input
                  id="title"
                  name="title"
                  value={formData.title}
                  placeholder="Enter task title..."
                  onChange={handleChange}
                />

                {fieldError("title")}

              </div>

              {/* Description */}

              <div className="mb-6">

                <label className="font-semibold">

                  Description

                </label>

                <Textarea
                  id="description"
                  name="description"
                  value={formData.description}
                  placeholder="Write task description..."
                  onChange={handleChange}
                />

                {fieldError("description")}

              </div>

              {/* Grid */}

              <div className="grid md:grid-cols-2 gap-6">

                <div>

                  <label className="font-semibold">

                    Priority

                  </label>

                  <Select
                    name="priority"
                    value={formData.priority}
                    onChange={handleChange}
                    options={[
                      "High",
                      "Medium",
                      "Low",
                    ]}
                  />

                  {fieldError("priority")}

                </div>

                <div>

                  <label className="font-semibold">

                    Status

                  </label>

                  <Select
                    name="status"
                    value={formData.status}
                    onChange={handleChange}
                    options={[
                      "Pending",
                      "In Progress",
                      "Completed",
                    ]}
                  />

                  {fieldError("status")}

                </div>

              </div>

              <div className="grid md:grid-cols-2 gap-6 mt-6">

                {/* Category */}

                <div>
                  <label className="font-semibold">
                    Category
                  </label>

                  <Select
                    name="category"
                    value={formData.category}
                    onChange={handleChange}
                    options={[
                      "Personal",
                      "Work",
                      "College",
                      "Shopping",
                      "Health",
                      "Other",
                    ]}
                  />

                  {fieldError("category")}
                </div>

                {/* Due Date */}

                <div>
                  <label className="font-semibold">
                    Due Date
                  </label>

                  <DateInput
                    name="dueDate"
                    value={formData.dueDate}
                    onChange={handleChange}
                  />

                  {fieldError("dueDate")}
                </div>

              </div>

              {/* Buttons */}

              <div className="flex flex-wrap gap-4 mt-10">

                <button
                  type="submit"
                  className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-xl font-semibold transition"
                >
                  {mode === "add"
                    ? "🚀 Create Task"
                    : "💾 Update Task"}
                </button>

                <button
                  type="button"
                  onClick={() => navigate("/")}
                  className="bg-red-500 hover:bg-red-600 text-white px-8 py-3 rounded-xl font-semibold transition"
                >
                  ❌ Cancel
                </button>

                {mode === "update" && (
                  <button
                    type="button"
                    onClick={handleReset}
                    className="bg-yellow-500 hover:bg-yellow-600 text-white px-8 py-3 rounded-xl font-semibold transition"
                  >
                    🔄 Reset
                  </button>
                )}

              </div>

            </>
          )}

        </form>

      </div>
    </MainLayout>
  );
};

export default Task;