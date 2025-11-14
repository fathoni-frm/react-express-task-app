import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import apiClient from '../services/client'; 

const Dashboard = () => {
    const { user, logout } = useAuth();
    const [tasks, setTasks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [newTaskTitle, setNewTaskTitle] = useState('');

    const fetchTasks = async () => {
        setLoading(true);
        try {
            const response = await apiClient.get('/tasks');
            setTasks(response.data);
        } catch (error) {
            console.error('Gagal mengambil tugas:', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchTasks();
    }, []);

    const handleCreateTask = async (e) => {
        e.preventDefault();
        if (!newTaskTitle.trim()) return;
        try {
            await apiClient.post('/tasks', { title: newTaskTitle });
            setNewTaskTitle('');
            fetchTasks();
        } catch (error) {
            console.error('Gagal membuat tugas:', error);
        }
    };

    const handleDeleteTask = async (taskId) => {
        if (!window.confirm('Apakah Anda yakin ingin menghapus tugas ini?')) return;
        try {
            await apiClient.delete(`/tasks/${taskId}`);
            fetchTasks();
        } catch (error) {
            console.error('Gagal menghapus tugas:', error);
        }
    };

    const handleToggleComplete = async (task) => {
        try {
            await apiClient.put(`/tasks/${task.id}`, {
                title: task.title,
                description: task.description,
                is_completed: !task.is_completed
            });
            fetchTasks();
        } catch (error) {
            console.error('Gagal mengubah status:', error);
        }
    };

    if (loading) return <div className="text-center mt-10">Memuat Tugas...</div>;

    return (
        <div className="container mx-auto p-4 max-w-4xl">
            <header className="flex justify-between items-center mb-8 pb-4 border-b">
                <h1 className="text-3xl font-bold text-gray-800">Selamat datang, {user?.username}!</h1>
                <button onClick={logout} className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600 transition">
                    Logout
                </button>
            </header>

            <div className="mb-8 p-6 bg-white shadow-md rounded-lg">
                <h2 className="text-xl font-semibold mb-3">Tambah Tugas Baru</h2>
                <form onSubmit={handleCreateTask} className="flex space-x-3">
                    <input
                        type="text"
                        placeholder="Judul Tugas..."
                        value={newTaskTitle}
                        onChange={(e) => setNewTaskTitle(e.target.value)}
                        className="flex-grow p-3 border border-gray-300 rounded focus:ring-indigo-500 focus:border-indigo-500"
                        required
                    />
                    <button type="submit" className="bg-indigo-600 text-white px-5 py-3 rounded font-semibold hover:bg-indigo-700 transition">
                        Tambah
                    </button>
                </form>
            </div>

            <div className="space-y-4">
                {tasks.length === 0 ? (
                    <p className="text-center text-gray-500 mt-10">Anda belum memiliki tugas. Mari buat satu!</p>
                ) : (
                    tasks.map((task) => (
                        <div key={task.id} className={`flex items-center justify-between p-4 rounded-lg shadow ${task.is_completed ? 'bg-green-50' : 'bg-white'}`}>
                            <div className="flex-grow">
                                <h3 className={`text-lg font-semibold ${task.is_completed ? 'line-through text-gray-500' : 'text-gray-800'}`}>
                                    {task.title}
                                </h3>
                            </div>

                            <div className="flex space-x-2 ml-4">
                                <button onClick={() => handleToggleComplete(task)} className={`px-3 py-1 text-sm rounded transition ${task.is_completed ? 'bg-yellow-500 hover:bg-yellow-600 text-white' : 'bg-green-500 hover:bg-green-600 text-white'}`}>
                                    {task.is_completed ? 'Batalkan' : 'Selesai'}
                                </button>
                                <button onClick={() => handleDeleteTask(task.id)} className="bg-red-500 text-white px-3 py-1 text-sm rounded hover:bg-red-600 transition" >
                                    Hapus
                                </button>
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
};

export default Dashboard;