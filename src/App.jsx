import React,{useState,useMemo} from 'react'
import TaskTable from './components/TaskTable'
import TaskForm from './components/TaskForm'
import './App.css'

const App=() => {
  const [tasks,setTasks]=useState([
    {id: 1,description: 'Выполнить ЛР7',status: 'Активная задача',deadline: '2025-02-18'},
    {id: 2,description: 'Сдать курсы по БД',status: 'Задача выполнена',deadline: '2026-02-27'},
    {id: 3,description: 'Найти работу',status: 'Задача выполнена',deadline: '2026-02-27'}
  ])

  const [filter,setFilter]=useState('Все задачи')
  const [showForm,setShowForm]=useState(false)

  const addTask=task => {
    setTasks([...tasks,{id: Date.now(),...task}])
    setShowForm(false)
  }

  const deleteTask=id => {
    setTasks(tasks.filter(t => t.id!==id))
  }

  const updateStatus=(id,status) => {
    setTasks(tasks.map(t =>
      t.id===id? {...t,status}:t
    ))
  }

  // 🔹 ВАЖНО: обновление описания
  const updateDescription=(id,description) => {
    setTasks(tasks.map(t =>
      t.id===id? {...t,description}:t
    ))
  }

  const isOverdue=deadline => {
    return new Date(deadline)<new Date()
  }

  const filteredTasks=useMemo(() => {
    return tasks.filter(t => {
      if(filter==='Активные задачи') return t.status==='Активная задача'
      if(filter==='Выполненные задачи')
        return t.status==='Задача выполнена'||t.status==='Задача отменена'
      return true
    })
  },[tasks,filter])

  return (
    <div className="app">
      <header className="fixed-header">
        <span onClick={() => setFilter('Все задачи')} className={filter==='Все задачи'? 'active':''}>
          Все задачи
        </span>
        <span onClick={() => setFilter('Активные задачи')} className={filter==='Активные задачи'? 'active':''}>
          Активные задачи
        </span>
        <span onClick={() => setFilter('Выполненные задачи')} className={filter==='Выполненные задачи'? 'active':''}>
          Выполненные задачи
        </span>
      </header>

      <main className="main-content">
        <TaskTable
          tasks={filteredTasks}
          onDelete={deleteTask}
          onUpdateStatus={updateStatus}
          onUpdateDescription={updateDescription}
          isOverdue={isOverdue}
        />

        <div className="add-task-wrapper">
          <button onClick={() => setShowForm(true)}>Добавить задачу</button>
        </div>
      </main>

      {showForm&&<TaskForm onAdd={addTask} onClose={() => setShowForm(false)} />}
    </div>
  )
}

export default App
