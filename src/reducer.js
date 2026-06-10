const initialState = {
    tasks: []
}

const ADD_TASK = "ADD_TASK"
const DELETE_TASK = "DELETE_TASK"

function taskReducer(state = initialState, action) {
    switch(action.type){

        case ADD_TASK:
            return {
                ...state,
                tasks: [
                    ...state.tasks,
                    {
                        id: Date.now(),
                        text: action.payload,
                        completed: false
                    }
                ]
            }

        case DELETE_TASK:
            return {
                ...state,
                tasks: state.tasks.filter(task => task.id !== action.payload)
            }

        default:
            return state

    }
}

export default taskReducer