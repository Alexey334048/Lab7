import React from 'react'

const TaskTable=({tasks,onDelete,onUpdateStatus,isOverdue}) => {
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
					<tr key={task.id} className="task-row">
						<td>{task.description}</td>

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
							<button className="delete-btn" onClick={() => onDelete(task.id)}>🗑</button>
						</td>
					</tr>
				))}
			</tbody>


		</table>
	)
}

export default TaskTable
