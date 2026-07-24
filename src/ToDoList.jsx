import { useState } from "react";
import { v4 as uuidv4 } from "uuid";

export default function TODoList({ styles }) {
  // Initial state
  let [todos, setTodos] = useState([
    {
      task: "No tasks yet",
      id: uuidv4(),
      done: false,
    },
  ]);

  let [newTodo, setNewTodo] = useState("");

  // Mark one task as done
  let doneOne = (id) => {
    let newArr = todos.map((todo) => {
      if (todo.id === id) {
        return {
          ...todo,
          done: true,
        };
      } else {
        return todo;
      }
    });

    setTodos(newArr);
  };

  // Mark all tasks as done
  let doneAll = () => {
    let newArr = todos.map((todo) => {
      return {
        ...todo,
        done: true,
      };
    });
    

    setTodos(newArr);
  };

  // Uppercase one task
  let upperCaseOne = (id) => {
    let newArr = todos.map((todo) => {
      if (todo.id === id) {
        return {
          ...todo,
          task: todo.task.toUpperCase(),
        };
      } else {
        return todo;
      }
    });

    setTodos(newArr);
  };

  // Uppercase all tasks
  let upperCaseAll = () => {
    let newArr = todos.map((todo) => {
      return {
        ...todo,
        task: todo.task.toUpperCase(),
      };
    });

    setTodos(newArr);
  };

  // Add new task
  let addNewTask = () => {
    if (newTodo.trim() === "") {
      return;
    }

    if (todos.length === 1 && todos[0].task === "No tasks yet") {
      setTodos([
        {
          task: newTodo,
          id: uuidv4(),
          done: false,
        },
      ]);
    } else {
      setTodos((prevTodos) => [
        ...prevTodos,
        {
          task: newTodo,
          id: uuidv4(),
          done: false,
        },
      ]);
    }

    setNewTodo("");
  };

  // Update input field
  let updateTodoValue = (event) => {
    setNewTodo(event.target.value);
  };

  // Delete task
  let deleteTodo = (id) => {
    let copy = todos.filter((todo) => todo.id !== id);
    setTodos(copy);
  };

  return (
    <>
      <div style={styles} className="list">
        <h4>To Do List</h4>

        <input
          type="text"
          placeholder="Add Task"
          value={newTodo}
          onChange={updateTodoValue}
        />

        <br />
        <br />

        <button onClick={addNewTask}>Add</button>

        <hr />
        <hr />

        <h4>Tasks Todo</h4>

        <ul>
          {todos.map((todo) => (
            <li key={todo.id}>
              <span
                style={{
                  textDecoration: todo.done ? "line-through" : "none",
                }}
              >
                {todo.task}
              </span>

              &nbsp;&nbsp;

              <button onClick={() => deleteTodo(todo.id)}>
                Delete
              </button>

              &nbsp;&nbsp;

              <button onClick={() => upperCaseOne(todo.id)}>
                Upper Case One
              </button>

              &nbsp;&nbsp;

              <button onClick={() => doneOne(todo.id)}>
                Done One
              </button>
            </li>
          ))}
        </ul>

        <br />

        <button onClick={upperCaseAll}>
          Upper Case All
        </button>

        &nbsp;&nbsp;

        <button onClick={doneAll}>
          Done All
        </button>
      </div>
    </>
  );
}