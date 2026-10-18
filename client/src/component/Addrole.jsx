import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { addrole } from '../api/auth.js';

import { Loginrole } from './Loginrole.jsx';

export const Addrole = () => {
  const location = useLocation();
  const navigate = useNavigate();

  // Normalize role (handle lowercase matches like 'seller' or 'deliverypartner')
  const incomingrole = location.state?.role || "";

  const roleLogin = () =>{
    navigate('/login-role');
  };

  const [formData, setFormData] = useState({
    role: incomingrole,
    password: ""
  });

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (incomingrole) {
      setFormData(prev => ({ ...prev, role: incomingrole }));
    }
  }, [incomingrole]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setMessage("");
    setLoading(true);

    try {
      const res = await addrole(formData);
      setMessage(res?.data?.message || "Role added successfully!");

      // Dynamic redirect based on the assigned role
      const redirectPath = formData.role === "deliverypartner" ? "/delivery" : "/seller";

      setTimeout(() => {
        navigate(redirectPath);
      }, 1200);

    } catch (err) {
      setError(err?.response?.data?.message || err.message || "Failed to add role");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex justify-center items-center min-h-[60vh]">
      <form onSubmit={handleSubmit} className="flex flex-col gap-4 w-full max-w-sm p-6 border rounded-lg shadow-sm">
        <h2 className="text-xl font-semibold text-gray-800">Assign Partner Role</h2>

        {message && <div className="p-2 text-sm text-green-700 bg-green-100 rounded">{message}</div>}
        {error && <div className="p-2 text-sm text-red-700 bg-red-100 rounded">{error}</div>}

        <div className="flex flex-col gap-1">
          <label className="text-sm font-medium text-gray-700">Role</label>
          <input 
            type="text"
            name="role"
            value={formData.role}
            onChange={handleChange}
            readOnly={Boolean(incomingrole)}
            className="border rounded p-2 bg-gray-100 cursor-not-allowed"
          />
        </div>

        <div className="flex flex-col gap-1">
          <label className="text-sm font-medium text-gray-700">Confirm Password</label>
          <input 
            type="password"
            name="password" 
            placeholder="Enter your current password" 
            value={formData.password}
            onChange={handleChange}
            required
            className="border rounded p-2"
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 rounded transition disabled:opacity-50"
        >
          {loading ? "Verifying..." : incomingrole ? `Continue as ${incomingrole}` : "Submit"}
        </button>
        <div
        className='flex justify-center'
        >
            <span>
                Already have Account ? 
            </span>
            <span
            className='text-blue-800 cursor-pointer'
            onClick={()=>roleLogin()}
            >Login</span>
        </div>
      </form>
    </div>
  );
};