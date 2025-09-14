import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addTodo, toggleTodo, deleteTodo,updateTodo } from './todoSlice';
import styles from './TodoApp.module.css';

export function TodoApp() {
  const [text, setText] = useState('');
  const [editId, setEditId] = useState(null);
  const [editText, setEditText] = useState('');

  const todos = useSelector(state => state.todos);
  console.log("todos", todos)
  const dispatch = useDispatch();

  const handleAdd = () => {
    if (text.trim() === '') return;
    dispatch(addTodo(text));
    setText('');
  };

  return (
    <div className={styles.container}>
      <h2>Todo List</h2>
      <div className={styles.inputSection}>
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Add a new todo"
        />
        <button onClick={handleAdd}>Add</button>
      </div>
      <ul className={styles.todoList}>
        {todos.map(todo => (
          <li key={todo.id} className={todo.completed ? styles.completed : ''}>
            {editId === todo.id ? (
              <>
                <input
                  type="text"
                  value={editText}
                  onChange={(e) => setEditText(e.target.value)}
                />
                <button
                  onClick={() => {
                    dispatch(updateTodo({ id: todo.id, newText: editText }));
                    setEditId(null);
                    setEditText('');
                  }}
                >
                  Save
                </button>
                <button onClick={() => setEditId(null)}>Cancel</button>
              </>
            ) : (
              <>
                <span onClick={() => dispatch(toggleTodo(todo.id))}>
                  {todo.text}
                </span>
                <button onClick={() => {
                  setEditId(todo.id);
                  setEditText(todo.text);
                }}>
                  ✏️
                </button>
                <button onClick={() => dispatch(deleteTodo(todo.id))}>❌</button>
              </>
            )}
          </li>
        ))}

      </ul>
    </div>
  );
}
