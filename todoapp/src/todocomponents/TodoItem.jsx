import styles from "./Todoitem.module.css";

export default function TodoItem({ item, todos, setTodos }) {
  function handleDelete(item) {
    console.log("delete button clicked", item);
    setTodos(todos.filter((todo) => todo !== item));
  }
  function handleClick(name) {
    setTodos(
      todos.map((todo) =>
        todo.name === name ? { ...todo, done: !todo.done } : todo
      )
    );
  }
  const className = item.done ? styles.completed : "";
  return (
    <div className={styles.todoitem}>
      <div className={styles.itemname}></div>
      <span className={className} onClick={() => handleClick(item.name)}>
        {item.name}
      </span>
      <span>
        <button
          onClick={() => handleDelete(item)}
          className={styles.deleteButton}
        >
          X
        </button>
      </span>
      <hr className={styles.line} />
    </div>
  );
}
