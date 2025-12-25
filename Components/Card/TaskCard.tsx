import React from 'react'
import Card from 'react-bootstrap/Card';
import { useState } from 'react';

export type TaskStatus = 'To Do' | 'In Progress' | 'Done';

export interface Task {
    title: string;
    description: string;
    status: TaskStatus;
    color: string;
  }

interface TaskCardProps {
    task : Task
    onClick : (task : Task) => void
    draggable?: boolean
    onDragStart?: (e: React.DragEvent<HTMLDivElement>, task: Task) => void
}

const TaskCard = ({task , onClick , onDragStart} : TaskCardProps) => {
    return  (
      <div
      draggable ={true}
      onDragStart={(e) => onDragStart?.(e, task)}
      >
    <Card 
    style={{ width: '18rem', backgroundColor: `${task.color}` , cursor: 'pointer'}} 
    onClick = {() => onClick(task)}
    >
    <Card.Body>
      <Card.Title>{task.title}</Card.Title>
      <Card.Text>{task.description}</Card.Text>
    </Card.Body>
  </Card>
      </div>
    )
}

export default TaskCard