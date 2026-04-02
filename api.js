import axios from 'axios';

const api = axios.create({
    baseURL: 'http://localhost:5000/api',
    withCredentials: true, // Crucial for sending/receiving cookies (express-session for CAPTCHA)
});

export const getCaptcha = () => api.get('/captcha', { responseType: 'text' });
export const registerUser = (data) => api.post('/auth/register', data);
export const loginUser = (data) => api.post('/auth/login', data);
export const verifyOTP = (data) => api.post('/auth/verify-otp', data);

export default api;
