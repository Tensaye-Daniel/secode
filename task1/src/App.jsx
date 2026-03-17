import React from 'react';

const TaskList = () => {
  const tasks = [
    { id: 101, title: "Learn React" },
    { id: 102, title: "Master .map()" },
    { id: 103, title: "Build an App" }
  ];

  return (
    <div >
      <h1>My Task List</h1>
      <ul>
        {tasks.map((task) => (
          <li key={task.id}>
            {task.title}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default TaskList; 