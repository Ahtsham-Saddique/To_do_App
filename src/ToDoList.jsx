import { useState } from "react";
import { v4 as uuidv4 } from "uuid";
import "./ToDoList.css";

export default function TODoList() {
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
      <div className="list">
        <h4>To Do List</h4>
        <p className="subtitle">Stay organized and get things done</p>

        <div className="input-row">
          <input
            type="text"
            placeholder="Add Task"
            value={newTodo}
            onChange={updateTodoValue}
            onKeyDown={(e) => e.key === "Enter" && addNewTask()}
          />
          <button className="btn-add" onClick={addNewTask}>
            Add
          </button>
        </div>

        <hr className="divider" />

        <h4 className="tasks-header">
          Tasks Todo
          {todos.length > 0 && (
            <span className="task-count">{todos.length}</span>
          )}
        </h4>

        <ul>
          {todos.map((todo) => (
            <li key={todo.id}>
              <span className={`task-text ${todo.done ? "done" : ""}`}>
                {todo.task}
              </span>
              <div className="btn-group">
                <button className="btn-delete" onClick={() => deleteTodo(todo.id)}>
                  Delete
                </button>
                <button className="btn-upper-one" onClick={() => upperCaseOne(todo.id)}>
                  Upper
                </button>
                <button className="btn-done-one" onClick={() => doneOne(todo.id)}>
                  Done
                </button>
              </div>
            </li>
          ))}
          {todos.length === 0 && (
            <li className="empty-state">No tasks yet. Add one above!</li>
          )}
        </ul>

        <div className="bulk-actions">
          <button className="btn-upper-all" onClick={upperCaseAll}>
            Upper Case All
          </button>
          <button className="btn-done-all" onClick={doneAll}>
            Done All
          </button>
        </div>
      </div>
    </>
  );
}