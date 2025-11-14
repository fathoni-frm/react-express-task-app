import React, { useState } from 'react';
import axios from 'axios';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const API_URL = 'http://localhost:5000/api/auth';

const Login = () => {
    const [formData, setFormData] = useState({ email: '', password: '' });
    const [message, setMessage] = useState('');
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setMessage('');

        try {
            const response = await axios.post(`${API_URL}/login`, formData);
            const { token, user } = response.data;
            
            login(token, user);

            setMessage('✅ Login Berhasil! Mengarahkan ke Dashboard...');
            setTimeout(() => navigate('/dashboard'), 1000);
        } catch (error) {
            const errorMsg = error.response?.data?.msg || 'Terjadi kesalahan saat login.';
            setMessage(`❌ ${errorMsg}`);
        }
    };
    
    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100">
            <div className="p-8 bg-white shadow-lg rounded-lg w-full max-w-md">
                <h2 className="text-3xl font-bold mb-6 text-center text-gray-800">Masuk Akun</h2>

                {message && (
                    <div className={`p-3 mb-4 rounded ${message.startsWith('✅') ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                        {message}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-4">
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
                        Masuk
                    </button>
                </form>

                <p className="mt-6 text-center text-gray-600">
                    Belum punya akun? <Link to="/register" className="text-indigo-600 font-semibold hover:underline">Daftar sekarang</Link>
                </p>
            </div>
        </div>
    );
};

export default Login;