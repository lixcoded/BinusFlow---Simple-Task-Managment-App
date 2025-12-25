import React from 'react'
import Sidebar from '../../Layout/Sidebar/Sidebar'
import {Search , Trash2 , Plus, Divide} from 'lucide-react'
import TaskCard from '../../Card/TaskCard'
import type {Task , TaskStatus} from '../../Card/TaskCard'
import { useState , useEffect } from 'react'
import Button from 'react-bootstrap/Button';
import Dropdown from 'react-bootstrap/Dropdown';
import DropdownButton from 'react-bootstrap/DropdownButton';
import Modal from 'react-bootstrap/Modal';
import './Dashboard.css'
import {Zap , Timer , Check} from 'lucide-react'
import { useColors } from  "../../../src/Context/ColorContext";


const Dashboard = () => {
  const { colors } = useColors();
  const [task , setTask] = useState<Task[]>([]);
  const [taskTitle , setTaskTitle] = useState<string>("")
  const [taskDescription , setTaskDescription] = useState<string>("")
  const [taskStatus, setTaskStatus] = useState<TaskStatus>("To Do");
  const [showModalAddTask , setShowModalAddTask] = useState<boolean>(false);
  const [showModalDeleteAllTask , setShowModalDeleteAllTask] = useState<boolean>(false);
  const [selectedColor, setSelectedColor] = useState("");
  const [search , setSearch] = useState<string>("");  
  const [showDetails, setShowDetails] = useState(false);
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);
  const [deleteSelectedTask , setDeleteSelectedTask] = useState<Task | null>(null);
  const [showDeleteTaskModal , setShowDeleteTaskModal] = useState<boolean>(false);
  const [draggedTask , setDraggedTask] = useState<Task | null>(null);

  useEffect(() => {
    colors.length > 0 ? setSelectedColor(colors[0]) : alert("No color added")
  }, [colors])

  const filteredTasks = task.filter(t => {
      const keyword = search.trim().toLowerCase();
      return (
        t.title.toLowerCase().includes(keyword) ||
        t.description.toLowerCase().includes(keyword)
      );
    })

    const  HandledeleteSelectedTask = (taskToDelete : Task | null) => {
      if (taskToDelete) {
        const updatedTasks = task.filter(t => t !== taskToDelete);
        setTask(updatedTasks);
        setShowDeleteTaskModal(false);
      }
    }

    const handleCardDetailModal = (task : Task) => {
      setSelectedTask(task);
      setShowDetails(!showDetails);
    }

    const handleDeleteTaskModal = (task : Task) => { 
      setDeleteSelectedTask(task);
      setShowDeleteTaskModal(true);
    }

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
    setSelectedColor("");
  }

  const deleteAllTask = () => {
    setTask([])
    handleToggleModalDeleteAllTask()
  }

  const handleOnDrag = (e : React.DragEvent , task : Task) => {
    setDraggedTask(task);
  }

  const handleDrop = (newStatus: TaskStatus) => {
    if (!draggedTask) return;
    setTask(prev => prev.map(t => t === draggedTask ? { ...t, status: newStatus } : t
      )
    );
    setDraggedTask(null);
  };
  
  return (
   <div className = "app-container">
      <Sidebar />
      <div className="main-content">

        <div className="toolbar bg-white border-bottom p-3 d-flex align-items-center gap-3">

          <div className="search-wrapper">
            <input 
            type="text" 
            placeholder="Search..." 
            className = "search-input form-control"
            value = {search}
            onChange = {(e) => setSearch(e.target.value)}
            />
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
  
  <div 
  className="task-column"
  onDragOver={(e) => e.preventDefault()}
  onDrop={() =>  handleDrop("To Do")}
  >
    <h5>To Do <Zap size = {21}/></h5> 
    {filteredTasks
      .filter(t => t.status === "To Do")
      .map((t, i) => (
        <TaskCard key={i} 
        task={t} 
        onClick = {handleCardDetailModal}
        draggable
        onDragStart={handleOnDrag}
        />
      ))}
  </div>

  <div className="task-column"
  onDragOver={(e) => e.preventDefault()}
  onDrop={() =>  handleDrop("In Progress")}
  >
    <h5>In Progress <Timer size = {21}/></h5>
    {filteredTasks
      .filter(t => t.status === "In Progress")
      .map((t, i) => (
        <TaskCard key={i} 
        task={t} 
        onClick = {handleCardDetailModal}
        draggable
        onDragStart={handleOnDrag}
        />
      ))}
  </div>

  <div className="task-column"
  onDragOver={(e) => e.preventDefault()}
  onDrop={() =>  handleDrop("Done")}
  >
    <h5>Done <Check size = {21}/></h5>
    {filteredTasks
      .filter(t => t.status === "Done")
      .map((t, i) => (
        <TaskCard key={i} 
        task={t} 
        onClick = {handleCardDetailModal}
        draggable
        onDragStart={handleOnDrag}
        />
      ))}
  </div>
      </div>
      </div>
      </div>

    {showDetails && selectedTask && (
  <div
    className="modal show"
    style={{
      display: "block",
      position: "fixed",
      inset: 0,
      background: "rgba(0, 0, 0, 0.4)",
      backdropFilter: "blur(2px)",
    }}
  >
    <Modal.Dialog centered>
      <Modal.Header closeButton onClick={() => setShowDetails(false)}>
        <Modal.Title>Task Detail</Modal.Title>
      </Modal.Header>

      <Modal.Body >
        <p style={{ fontSize: "18px"}}>
          <strong>Title:</strong> {selectedTask.title}
        </p>

        <p style={{ fontSize: "18px" }}>
          <strong>Description:</strong> {selectedTask.description}
        </p>

        <p style={{ fontSize: "18px" }}>
          <strong>Status:</strong>{" "}
            {selectedTask.status}
        </p>
      </Modal.Body>

      <Modal.Footer>
        <Button variant = "danger" onClick = {() => {
          handleDeleteTaskModal(selectedTask)
          setShowDetails(false)
        }}>
          Delete Task
        </Button>
        <Button variant="primary" onClick={() => setShowDetails(false)}>
          Close
        </Button>
      </Modal.Footer>
    </Modal.Dialog>
  </div>
)}

    {showDeleteTaskModal && deleteSelectedTask &&  <div
      className="modal show"
      style={{ display: 'block', position: 'fixed' , background: 'rgba(0, 0, 0, 0.4)' , backdropFilter : 'blur(2px)'}}
      >
      <Modal.Dialog >
        <Modal.Header closeButton onClick = {() => setShowDeleteTaskModal(false)}>
        </Modal.Header>
        <Modal.Body>
          <p style = {{fontSize : "18px"}}>Are you sure want to delete this tasks? </p>
          <span style = {{fontSize : "18px" , display : 'flex'}}>{selectedTask?.title} - Delete</span>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick = {() => setShowDeleteTaskModal(false)}>Cancel</Button>
          <Button variant="danger" onClick = {() => HandledeleteSelectedTask(selectedTask)}>Delete</Button>
        </Modal.Footer>
      </Modal.Dialog>
    </div>}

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
    onChange = {(e) => setTaskTitle(e.target.value)} 
    required
    />
    
  </div>

  <div className="mb-3">
    <label className="form-label"><h6>Description</h6></label>
    <input type="text" 
    className="form-control"
    value = {taskDescription} 
    onChange = {(e) => setTaskDescription(e.target.value)}
    required
    />
    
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
    {colors.map((color, index) => (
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