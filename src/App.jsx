import './assets/css/App.css'

import { createStore } from 'redux'
import { Provider } from 'react-redux'
import taskReducer from './reducer'
import AddTask from './AddTask'
import TaskList from './TaskList'

const store = createStore(taskReducer)


function App() {
  return (
    <Provider store={store}>
      <div className="container">
      <div className="card">
        <h1>TASK MANAGER</h1>
        <AddTask />
        <TaskList />
      </div>
      </div>
    </Provider>
  )
}

export default App