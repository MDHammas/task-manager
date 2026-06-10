import './assets/css/AddTask.css'

import {useState} from 'react'
import {useDispatch} from 'react-redux'

function AddTask() {
    const [text, setText] = useState("")
    const dispatch = useDispatch()

    function handleAdd() {
        if(!text.trim()) return
        dispatch({type: "ADD_TASK", payload: text})
        setText("")
    }

    return (
        <div className="add-task">
        <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Enter Task..."
        />
        <button onClick={handleAdd}>Add Task</button>
        </div>
    )
}

export default AddTask