function TaskItem({ task, deleteTask, editTask }) {

    return (

        <div className="task-item">

            <h3>{task.title}</h3>

            <div>

                <button onClick={() => editTask(task)}>
                    Edit
                </button>

                <button onClick={() => deleteTask(task._id)}>
                    Delete
                </button>

            </div>

        </div>

    );
}

export default TaskItem;