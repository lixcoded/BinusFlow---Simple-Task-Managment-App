import React from 'react'
import Sidebar from '../../Layout/Sidebar/Sidebar'
import {Search , Trash2 , Plus, Divide} from 'lucide-react'
import TaskCard from '../../Card/TaskCard'
import type {Task , TaskStatus} from '../../Card/TaskCard'
import { useState } from 'react'
import Button from 'react-bootstrap/Button';
import Dropdown from 'react-bootstrap/Dropdown';
import DropdownButton from 'react-bootstrap/DropdownButton';
import Modal from 'react-bootstrap/Modal';
const DEFAULT_COLORS = ['#FF6B6B', '#4ECDC4', '#45B7D1', '#FFA07A', '#98D8C8'];

const Dashboard = () => {
  const [task , setTask] = useState<Task[]>([]);
  const [taskTitle , setTaskTitle] = useState<string>("")
  const [taskDescription , setTaskDescription] = useState<string>("")
  const [taskStatus, setTaskStatus] = useState<TaskStatus>("To Do");
  const [showModalAddTask , setShowModalAddTask] = useState<boolean>(false);
  const [showModalDeleteAllTask , setShowModalDeleteAllTask] = useState<boolean>(false);
  const [selectedColor, setSelectedColor] = useState(DEFAULT_COLORS[0]);
  
  const handleToggleModalAddTask = () => {
    setShowModalAddTask(!showModalAddTask);
  }

  const handleToggleModalDeleteAllTask = () => {
    setShowModalDeleteAllTask(!showModalDeleteAllTask);
  }

  const handleCreateTask = () => {
    const newTask: Task = {
      title: taskTitle,
      description: taskDescription,
      status: taskStatus,
      color: selectedColor,
    };
  
    setTask([...task, newTask]);
    setShowModalAddTask(false);
  
    resetForm()
  };
  
  const resetForm = () => {
    setTaskTitle("");
    setTaskDescription("");
    setTaskStatus("To Do");
    setSelectedColor(DEFAULT_COLORS[0]);
  }

  const deleteAllTask = () => {
    setTask([])
    handleToggleModalDeleteAllTask()
  }

  return (
   <div className = "app-container">
      <Sidebar />
      <div className="main-content">

        <div className="toolbar bg-white border-bottom p-3 d-flex align-items-center gap-3">

          <div className="search-wrapper">
            <input 
            type="text" 
            placeholder="Search..." 
            className = "search-input form-control"/>
          </div>
          
          <button className = "btn btn-primary d-flex align-items-center gap-2 rounded-3  " onClick = {handleToggleModalAddTask}>
            <Plus size={21}/>
          </button>
          <button className="btn btn-danger d-flex align-items-center gap-2 rounded-3" onClick = {handleToggleModalDeleteAllTask}>
            <Trash2 size={21}/>
          </button>

        </div>
          
      <div className="d-flex gap-4 mt-4">

      <div className="task-board">
  
  <div className="task-column">
    <h5>To Do</h5>
    {task
      .filter(t => t.status === "To Do")
      .map((t, i) => (
        <TaskCard key={i} task={t} />
      ))}
  </div>

  <div className="task-column">
    <h5>In Progress</h5>
    {task
      .filter(t => t.status === "In Progress")
      .map((t, i) => (
        <TaskCard key={i} task={t} />
      ))}
  </div>

  <div className="task-column">
    <h5>Done</h5>
    {task
      .filter(t => t.status === "Done")
      .map((t, i) => (
        <TaskCard key={i} task={t} />
      ))}
  </div>

      </div>


      //main content
      </div>

      //app contaner 
      </div>



      {showModalAddTask &&  <div
      className="modal show"
      style={{ display: 'block', position: 'fixed' , background: 'rgba(0, 0, 0, 0.4)' , backdropFilter : 'blur(2px)'}}
      >
      <Modal.Dialog>
        <Modal.Header closeButton onClick = {handleToggleModalAddTask}>
          <Modal.Title>Create New Task</Modal.Title>
        </Modal.Header>
        <Modal.Body>

  <div className="mb-3">
    <label className="form-label"><h6>Title</h6></label>
    <input 
    type="text" 
    className="form-control"
    value = {taskTitle}
    onChange = {(e) => setTaskTitle(e.target.value)} />
  </div>

  <div className="mb-3">
    <label className="form-label"><h6>Description</h6></label>
    <input type="text" 
    className="form-control"
    value = {taskDescription} 
    onChange = {(e) => setTaskDescription(e.target.value)}/>
  </div>

  <div className="mb-3">
    <label className="form-label"><h6>Status</h6></label>
    <DropdownButton 
      id="dropdown-basic-button" 
      title={taskStatus}
      variant="secondary"
    >
      <Dropdown.Item onClick={() => setTaskStatus("To Do")}>To Do</Dropdown.Item>
      <Dropdown.Item onClick={() => setTaskStatus("In Progress")}>In Progress</Dropdown.Item>
      <Dropdown.Item onClick={() => setTaskStatus("Done")}>Done</Dropdown.Item>
    </DropdownButton>
  </div>

  <label className="block text-sm font-medium mt-3 mb-2">
    <h6>Color</h6>
  </label>
  <div className="d-flex gap-2 flex-wrap " > 
    {DEFAULT_COLORS.map((color, index) => (
      <div
        key={index}
        onClick={() => setSelectedColor(color)}
        style={{
          width: "32px",
          height: "32px",
          borderRadius: "50%",
          backgroundColor: color,
          cursor: "pointer",
        }}
        className={selectedColor === color ? "border border-2 border-dark" : "" }
      ></div>
    ))}
  </div>
</Modal.Body>
        <Modal.Footer>
          <Button variant="danger" onClick={handleToggleModalAddTask}>Close</Button>
          <Button variant="primary" onClick = {handleCreateTask}>Save changes</Button>
        </Modal.Footer>
      </Modal.Dialog>
    </div>}

{showModalDeleteAllTask &&   <div
      className="modal show"
      style={{ display: 'block', position: 'fixed' , background: 'rgba(0, 0, 0, 0.4)' , backdropFilter : 'blur(2px)'}}
      >
      <Modal.Dialog >
        <Modal.Header closeButton onClick = {handleToggleModalDeleteAllTask}>
        </Modal.Header>
        <Modal.Body>
          <p style = {{fontSize : "18px"}}>Are you sure want to delete all the tasks? </p>
          <span style = {{color : "red" , fontSize : "18px"}}> this action will delete any exiting class</span>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleToggleModalDeleteAllTask}>Cancel</Button>
          <Button variant="danger" onClick = {deleteAllTask}>Delete</Button>
        </Modal.Footer>
      </Modal.Dialog>
    </div>}

   </div>
  )
}

export default Dashboard