import { useState } from "react"


export default function ToDoList() {

    const [tasks, setTasks] = useState([]);
    const [completedTasks, setCompletedTasks] = useState([]);
    const [newTask, setNewTask] = useState('');
    const [editingId, setEditingId] = useState(null);
    const [editText, setEditingText] = useState('');

    function handleInputChange(e) {
        setNewTask(e.target.value)
    }

    function addTask() {
        if (newTask.trim()) {
            const task = {
                id: Date.now().toString(),
                value: newTask.trim()
            }
            setTasks(t => [...t, task]);
            setNewTask('');
        }
    }

    function deleteTask(id) {
        setTasks(tasks.filter((task) => task.id !== id))
    }

    function moveTaskUp(index) {
        if (index > 0) {
            const updatedTasks = [...tasks];
            [updatedTasks[index], updatedTasks[index - 1]] =
                [updatedTasks[index - 1], updatedTasks[index]]
            setTasks(updatedTasks);
        }
    }

    function moveTaskDown(index) {
        if (index < tasks.length - 1) {
            const updatedTasks = [...tasks];
            [updatedTasks[index], updatedTasks[index + 1]] =
                [updatedTasks[index + 1], updatedTasks[index]]
            setTasks(updatedTasks);
        }
    }

    function setDoneTask(id) {
        const chosenTask = tasks.find(task => task.id === id);
        setTasks(tasks.filter(task => task.id !== id))
        setCompletedTasks(t => [...t, chosenTask])
    }

    function revertTask(id) {
        const chosenTask = completedTasks.find(task => task.id === id);
        setCompletedTasks(completedTasks.filter(task => task.id !== id))
        setTasks(t => [...t, chosenTask])
    }

    function startEdit(id) {
        setEditingId(id);
        const task = tasks.find(task => task.id === id);
        setEditingText(task.value);
    }

    function saveEdit(id) {
        if (!editText.trim()) return;

        setTasks(tasks.map((task) => (
            task.id === id ? { ...task, value: editText.trim() } : task
        )));

        setEditingId(null);
        setEditingText('');
    }

    return (
        <div className="to-do-list">
            <h1>ToDoList</h1>
            <div>
                <input
                    type="text"
                    placeholder="Enter a task..."
                    value={newTask}
                    onChange={handleInputChange} 
                    />
                <button className="add-btn"
                    onClick={addTask}>Add</button>
            </div>

            <ol>
                {tasks.map((task, index) =>
                    <li key={task.id}>
                        {editingId === task.id ? (
                            <>
                                <input type="text"
                                    className="text"
                                    value={editText}
                                    autoFocus
                                    onChange={(e) => { setEditingText(e.target.value) }} />
                                <button className="save-btn"
                                    onClick={() => saveEdit(task.id)}>Save</button>
                            </>
                        ) : (
                            <span className="text" onClick={() => startEdit(task.id)}>{task.value}</span>

                        )}
                        <button
                            className="delete-btn"
                            onClick={() => deleteTask(task.id)}>Delete</button>
                        <button
                            className="up-btn"
                            onClick={() => moveTaskUp(index)}>Up</button>
                        <button
                            className="down-btn"
                            onClick={() => moveTaskDown(index)}>Down</button>
                        <button
                            className="done-btn"
                            onClick={() => setDoneTask(task.id)}>Done</button>
                    </li>
                )}
            </ol>
            <div>
                <h1>Completed Tasks</h1>
                <ol>
                    {completedTasks.map((task) =>
                        <li key={task.id}>
                            <span className="text">{task.value}</span>
                            <button
                                className="revert-btn"
                                onClick={() => revertTask(task.id)}>Revert</button>
                        </li>
                    )}
                </ol>
            </div>
        </div>
    )
}