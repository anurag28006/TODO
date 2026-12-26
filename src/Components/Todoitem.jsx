function TodoItem({todo,deleteTodo,toggleTodo}){
    return(
        <div className="todo">
          <span
            className={todo.completed ? "completed": " "}
            onClick={()=>toggleTodo(todo.id)}>
                {todo.text}
          </span>

          <button 
            className="delete"
            onClick={()=>deleteTodo(todo.id)}>
            Delete
          </button>
        </div>
    )
}

export default TodoItem;