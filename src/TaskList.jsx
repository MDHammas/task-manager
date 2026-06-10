import './assets/css/TaskList.css'

import {useSelector, useDispatch} from 'react-redux'

function TaskList() {
    const tasks = useSelector((state) => state.tasks)
    const dispatch = useDispatch()
    if(tasks.length === 0) {
        return (<p className="empty">No tasks yet. Add one above!</p>)
    }
    return (
        <>
        <ul className="task-list">
            {tasks.map((task) => (
                <li className="task-item" key={task.id}>
                    <span>{task.text}</span>
                    <button onClick={() => dispatch({type: "DELETE_TASK", payload: task.id})}>
                        Delete
                    </button>
                </li>
            )
            )
            }
        </ul>
        </>
    )
}

export default TaskList