import TaskItem from "./TaskItem";

function TaskList({ tasks, deleteTask, editTask }) {

    return (

        <div>

            {
                tasks.map((task) => (

                    <TaskItem
                        key={task._id}
                        task={task}
                        deleteTask={deleteTask}
                        editTask={editTask}
                    />

                ))
            }

        </div>

    );
}

export default TaskList;