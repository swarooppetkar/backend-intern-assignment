import { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';

const Dashboard = () => {
    const [tasks, setTasks] = useState([]);
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const { user } = useAuth();

    const fetchTasks = async () => {
        try {
            const res = await axios.get('http://localhost:3000/api/tasks');
            setTasks(res.data);
        } catch (err) {
            console.error('Failed to fetch tasks', err);
        }
    };

    useEffect(() => {
        fetchTasks();
    }, []);

    const handleCreateTask = async (e) => {
        e.preventDefault();
        try {
            await axios.post('http://localhost:3000/api/tasks', { title, description });
            setTitle('');
            setDescription('');
            fetchTasks();
        } catch (err) {
            console.error('Failed to create task', err);
        }
    };

    const handleDeleteTask = async (id) => {
        try {
            await axios.delete(`http://localhost:3000/api/tasks/${id}`);
            fetchTasks();
        } catch (err) {
            console.error('Failed to delete task', err);
        }
    };

    const handleStatusUpdate = async (id, currentStatus) => {
        try {
            const newStatus = currentStatus === 'PENDING' ? 'COMPLETED' : 'PENDING';
            await axios.put(`http://localhost:3000/api/tasks/${id}`, { status: newStatus });
            fetchTasks();
        } catch (err) {
            console.error('Failed to update task', err);
        }
    };

    return (
        <div>
            <h1>Dashboard</h1>
            <div className="card">
                <h3>Create New Task</h3>
                <form onSubmit={handleCreateTask}>
                    <input
                        type="text"
                        placeholder="Title"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        required
                    />
                    <input
                        type="text"
                        placeholder="Description"
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                    />
                    <button type="submit">Add Task</button>
                </form>
            </div>

            <div style={{ display: 'grid', gap: '1rem' }}>
                {tasks.map((task) => (
                    <div key={task.id} className="card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <div>
                            <h3>{task.title}</h3>
                            <p>{task.description}</p>
                            <small>Status: {task.status}</small>
                        </div>
                        <div>
                            <button onClick={() => handleStatusUpdate(task.id, task.status)} style={{ marginRight: '0.5rem', background: task.status === 'COMPLETED' ? 'green' : 'orange' }}>
                                {task.status === 'COMPLETED' ? 'Mark Pending' : 'Mark Done'}
                            </button>
                            <button onClick={() => handleDeleteTask(task.id)} style={{ background: 'red' }}>Delete</button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Dashboard;
