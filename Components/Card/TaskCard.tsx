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
}

const TaskCard = ({task} : TaskCardProps) => {
    return  <Card style={{ width: '18rem', backgroundColor: `${task.color}` }}>
    <Card.Body>
      <Card.Title>{task.title}</Card.Title>
      <Card.Text>{task.description}</Card.Text>
    </Card.Body>
  </Card>
}

export default TaskCard