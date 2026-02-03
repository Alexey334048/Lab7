import React,{useState} from 'react'

const TaskForm=({onAdd,onClose}) => {
	const [data,setData]=useState({
		description: '',
		status: '',
		deadline: ''
	})
	const [errors,setErrors]=useState({})

	const submit=e => {
		e.preventDefault()
		const err={}
		if(!data.description) err.description='Обязательно'
		if(!data.status) err.status='Обязательно'
		if(!data.deadline) err.deadline='Обязательно'
		setErrors(err)
		if(!Object.keys(err).length) onAdd(data)
	}

	// Закрытие при клике на overlay
	const handleOverlayClick=e => {
		if(e.target.classList.contains('modal-overlay')) {
			onClose()
		}
	}

	return (
		<div className="modal-overlay" onClick={handleOverlayClick}>
			<div className="modal">
				<h3>Добавить новую задачу</h3>

				<input
					placeholder="Описание"
					onChange={e => setData({...data,description: e.target.value})}
				/>
				{errors.description&&<span>{errors.description}</span>}

				<select
					value={data.status}
					className={`status-select ${data.status.replace(/\s/g,'-')}`}
					onChange={e => setData({...data,status: e.target.value})}
				>
					<option value="">Выберите статус</option>
					<option value="Активная задача">Активная задача</option>
					<option value="Задача выполнена">Задача выполнена</option>
					<option value="Задача отменена">Задача отменена</option>
				</select>
				{errors.status&&<span>{errors.status}</span>}

				<input
					type="date"
					onChange={e => setData({...data,deadline: e.target.value})}
				/>
				{errors.deadline&&<span>{errors.deadline}</span>}

				<button onClick={submit}>Создать задачу</button>
			</div>
		</div>
	)
}

export default TaskForm
