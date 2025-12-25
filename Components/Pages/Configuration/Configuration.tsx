import React from "react";
import Sidebar from "../../Layout/Sidebar/Sidebar";
import "./Configuration.css";
import { useState } from "react";
import { useColors } from  "../../../src/Context/ColorContext";
import { X } from "lucide-react";
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal'


const Configuration = () => {

  const {colors , addColor , removeColor} = useColors();
  const [modalAddColor , setModalAddColor] = useState<boolean>(false)
  const [color , setColor] = useState<string>("")

  const handleAddColorModal = () => {
    setModalAddColor(!modalAddColor)
  }

  return (
    <div className="app-container">
      <Sidebar />
      <div className="config-layout">
        <div className="config-content">

        <div className="config-header">
          <h3 style = {{color : '#1e3a8a'}}>This is configuration page</h3>
        </div>

          <h3 style = {{color : '#1e3a8a'}}>Color list</h3>

          <div className = "content-box">
          <div className="color-list">
            {colors.map(c => (
              <div
              key = {c}
              className="color-item"
              style={{ backgroundColor: c }}
              >
              <button className="delete-color-btn" onClick = {() => {removeColor(c)}}>
              <X size = {12} style = {{transform: 'translateY(-2px)' , color : 'white'}}/>
              </button>  
              </div>
            ))}
            <button 
            className="color-item add-color" 
            onClick = {handleAddColorModal}>
              <span style = {{transform: 'translateY(-3px)' , fontSize : '30px'}}>+</span>
            </button>
          </div>
          </div>

        </div>
      </div>

      {modalAddColor &&  <div
    className="modal show"
    style={{
      display: "block",
      position: "fixed",
      inset: 0,
      background: "rgba(0, 0, 0, 0.4)",
      backdropFilter: "blur(2px)",
    }}
  >
      <Modal.Dialog>
        <Modal.Header closeButton onClick = {handleAddColorModal}>
      </Modal.Header>
        <Modal.Body>
          <div className="add-color-form">
            <label className="form-label">Color</label>
            <input
              type="text"
              placeholder="#f0f0f0"
              className="form-control color-input"
              value = {color}
              onChange = {(e) => setColor(e.target.value)}
            />

            <div className="preview-section">
              <h6 className="preview-title">Preview</h6>
              <div className="color-preview-wrapper">
                <div className="color-preview" style = {{backgroundColor : color}}/>
              </div>
            </div>
          </div>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="danger" onClick = {handleAddColorModal}>Cancel</Button>
          <Button variant="primary" onClick =  {() => {
            addColor(color);
            setColor("");
            handleAddColorModal();
          }}>Save</Button>
        </Modal.Footer>
      </Modal.Dialog>
    </div>}
    </div>
  );
};

export default Configuration;
