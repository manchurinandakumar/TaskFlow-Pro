 const isValidEmail = (email) => {
  return String(email)
    .toLowerCase()
    .match(
      /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/
    );
};

export const validate = (group, name, value) => {
  /* ===========================
      SIGNUP
  =========================== */

  if (group === "signup") {
    switch (name) {
      case "name":
        if (!value) return "Name is required";
        return null;

      case "email":
        if (!value) return "Email is required";
        if (!isValidEmail(value)) return "Enter a valid email";
        return null;

      case "password":
        if (!value) return "Password is required";
        if (value.length < 4)
          return "Password must contain at least 4 characters";
        return null;

      default:
        return null;
    }
  }

  /* ===========================
      LOGIN
  =========================== */

  if (group === "login") {
    switch (name) {
      case "email":
        if (!value) return "Email is required";
        if (!isValidEmail(value)) return "Enter a valid email";
        return null;

      case "password":
        if (!value) return "Password is required";
        return null;

      default:
        return null;
    }
  }

  /* ===========================
      TASK
  =========================== */

  if (group === "task") {
    switch (name) {
      case "title":
        if (!value) return "Task title is required";
        if (value.length < 3)
          return "Title must contain at least 3 characters";
        if (value.length > 100)
          return "Title cannot exceed 100 characters";
        return null;

      case "description":
        if (!value) return "Description is required";
        if (value.length < 5)
          return "Description must contain at least 5 characters";
        if (value.length > 500)
          return "Description cannot exceed 500 characters";
        return null;

      case "priority":
        if (!value) return "Priority is required";
        return null;

      case "status":
        if (!value) return "Status is required";
        return null;

      case "category":
        if (!value) return "Category is required";
        return null;

      case "dueDate":
        if (!value) return "Due Date is required";
        return null;

      default:
        return null;
    }
  }

  return null;
};

const validateManyFields = (group, list) => {
  const errors = [];

  for (const field in list) {
    const err = validate(group, field, list[field]);

    if (err) {
      errors.push({
        field,
        err,
      });
    }
  }

  return errors;
};

export default validateManyFields;