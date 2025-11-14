import React, { useState } from 'react';
import axios from 'axios';
import { Link, useNavigate } from 'react-router-dom';

const API_URL = 'http://localhost:5000/api/auth';

const Register = () => {
    const [formData, setFormData] = useState({ username: '', email: '', password: '' });
    const [message, setMessage] = useState('');
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setMessage(''); 

        try {
            const response = await axios.post(`${API_URL}/register`, formData);
            setMessage(`✅ ${response.data.msg}. Silakan Login.`);
            setTimeout(() => navigate('/login'), 2000);
        } catch (error) {
            const errorMsg = error.response?.data?.msg || 'Terjadi kesalahan pada server.';
            setMessage(`❌ ${errorMsg}`);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100">
            <div className="p-8 bg-white shadow-lg rounded-lg w-full max-w-md">
                <h2 className="text-3xl font-bold mb-6 text-center text-gray-800">Daftar Akun</h2>

                {message && (
                    <div className={`p-3 mb-4 rounded ${message.startsWith('✅') ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                        {message}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-4">
                    <input
                        type="text" name="username" placeholder="Username" required
                        onChange={handleChange} className="w-full p-3 border border-gray-300 rounded focus:ring-indigo-500 focus:border-indigo-500"
                    />
                    <input
                        type="email" name="email" placeholder="Email" required
                        onChange={handleChange} className="w-full p-3 border border-gray-300 rounded focus:ring-indigo-500 focus:border-indigo-500"
                    />
                    <input
                        type="password" name="password" placeholder="Kata Sandi" required
                        onChange={handleChange} className="w-full p-3 border border-gray-300 rounded focus:ring-indigo-500 focus:border-indigo-500"
                    />

                    <button
                        type="submit"
                        className="w-full bg-indigo-600 text-white p-3 rounded-lg font-semibold hover:bg-indigo-700 transition duration-200"
                    >
                        Daftar
                    </button>
                </form>

                <p className="mt-6 text-center text-gray-600">
                    Sudah punya akun? <Link to="/login" className="text-indigo-600 font-semibold hover:underline">Masuk di sini</Link>
                </p>
            </div>
        </div>
    );
};

export default Register;