import React,{useState} from 'react'
import StatusDropdown from './StatusDropdown'

const TaskRow=({task,onDelete,onUpdate}) => {
	const [editing,setEditing]=useState(null)
	const [value,setValue]=useState('')

	const startEdit=(field) => {
		if(field==='deadline') return
		setEditing(field)
		setValue(task[field])
	}

	const finishEdit=() => {
		if(value.trim()) {
			onUpdate(task.id,editing,value)
		}
		setEditing(null)
	}

	return (
		<tr>
			<td onClick={() => startEdit('description')}>
				{editing==='description'? (
					<input
						className="edit-input"
						value={value}
						autoFocus
						onChange={e => setValue(e.target.value)}
						onBlur={finishEdit}
						onKeyDown={e => e.key==='Enter'&&finishEdit()}
					/>
				):task.description}
			</td>

			<td onClick={() => startEdit('status')}>
				{editing==='status'? (
					<StatusDropdown
						value={value}
						onChange={(v) => {
							onUpdate(task.id,'status',v)
							setEditing(null)
						}}
					/>
				):(
					<span className={`status-cell ${task.status}`}>{task.status}</span>
				)}
			</td>

			<td className={task.isOverdue? 'deadline-overdue':'deadline-normal'}>
				{task.deadline}
			</td>

			<td>
				<button className="delete-btn" onClick={() => onDelete(task.id)}>🗑</button>
			</td>
		</tr>
	)
}

export default TaskRow
