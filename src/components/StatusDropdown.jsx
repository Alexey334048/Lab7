import React,{useState,useRef,useEffect} from 'react'

const StatusDropdown=({value,onChange}) => {
	const [open,setOpen]=useState(true)
	const ref=useRef(null)

	const options=[
		'Активная задача',
		'Задача выполнена',
		'Задача отменена'
	]

	useEffect(() => {
		const handler=(e) => {
			if(ref.current&&!ref.current.contains(e.target)) {
				setOpen(false)
			}
		}
		document.addEventListener('mousedown',handler)
		return () => document.removeEventListener('mousedown',handler)
	},[])

	return (
		<div className="status-dropdown" ref={ref}>
			<div className="status-selected" onClick={() => setOpen(!open)}>
				{value}
			</div>

			{open&&(
				<div className="status-options">
					{options.map(o => (
						<div
							key={o}
							className="status-option"
							onClick={() => onChange(o)}
						>
							{o}
						</div>
					))}
				</div>
			)}
		</div>
	)
}

export default StatusDropdown
