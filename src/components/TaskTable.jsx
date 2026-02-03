import React,{useState} from 'react'

const TaskTable=({
	tasks,
	onDelete,
	onUpdateStatus,
	onUpdateDescription,
	isOverdue
}) => {
	const [editingId,setEditingId]=useState(null)
	const [value,setValue]=useState('')

	const startEdit=task => {
		setEditingId(task.id)
		setValue(task.description)
	}

	const finishEdit=id => {
		if(value.trim()) {
			onUpdateDescription(id,value)
		}
		setEditingId(null)
	}

	return (
		<table className="task-table">
			<thead>
				<tr>
					<th>Описание</th>
					<th>Статус</th>
					<th>Дедлайн</th>
					<th></th>
				</tr>
			</thead>

			<tbody>
				{tasks.map(task => (
					<tr key={task.id}>
						<td onClick={() => startEdit(task)}>
							{editingId===task.id? (
								<input
									autoFocus
									value={value}
									onChange={e => setValue(e.target.value)}
									onBlur={() => finishEdit(task.id)}
									onKeyDown={e => e.key==='Enter'&&finishEdit(task.id)}
								/>
							):(
								task.description
							)}
						</td>

						<td>
							<select
								value={task.status}
								className={`status-select ${task.status.replace(/\s/g,'-')}`}
								onChange={e => onUpdateStatus(task.id,e.target.value)}
							>
								<option value="Активная задача">Активная задача</option>
								<option value="Задача выполнена">Задача выполнена</option>
								<option value="Задача отменена">Задача отменена</option>
							</select>
						</td>

						<td className={isOverdue(task.deadline)? 'overdue':''}>
							{task.deadline.split('-').reverse().join('.')}
						</td>

						<td>
							<button className="delete-btn" onClick={() => onDelete(task.id)}>
								🗑
							</button>
						</td>
					</tr>
				))}
			</tbody>
		</table>
	)
}

export default TaskTable
