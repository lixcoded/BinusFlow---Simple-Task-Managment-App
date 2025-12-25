import {House ,Settings , Menu} from 'lucide-react'
import { useState } from 'react'
import { useNavigate , useLocation } from 'react-router-dom';
import './sidebar.css'

const Sidebar = () => {
  
  const [sidebarExpanded, setSidebarExpanded] = useState(true);

  const navigate = useNavigate();
  const location = useLocation();
  const currentPage = location.pathname;

  return (
    <div className={`sidebar ${sidebarExpanded ? 'expanded' : 'collapsed'}`}>
    <div className="p-3 border-bottom d-flex align-items-center justify-content-between">
      {sidebarExpanded && <h1 className="h5 mb-0 text-primary fw-bold">BinusFlow</h1>}
      <button 
        onClick={() => setSidebarExpanded(!sidebarExpanded)} 
        className="btn btn-light btn-sm"
      >
        <Menu size={20} />
      </button>
    </div>
    
    <nav className="flex-fill p-3">
      <button
        onClick={() => navigate('/dashboard')}
        className={`btn w-100 mb-2 d-flex align-items-center gap-2 ${
          currentPage === '/dashboard' ? 'btn-primary' : 'btn-light'
        }`}
      >
        <House size={20} />
        {sidebarExpanded && <span>Dashboard</span>}
      </button>
      
      <button
        onClick={() => navigate('/configuration')}
        className={`btn w-100 d-flex align-items-center gap-2 ${
          currentPage === '/configuration' ? 'btn-primary' : 'btn-light'
        }`}
      >
        <Settings size={20} />
        {sidebarExpanded && <span>Configuration</span>}
      </button>
    </nav>
  </div>
  )
}

export default Sidebar