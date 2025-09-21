import { useState } from 'react';
import { Navigate } from "react-router-dom";
import { postUser } from '../services/userServices';

function SignUpPage() {
    const [formData, setFormData] = useState({
        username: '',
        password: '',
        name: '',
        category: '',
        confirmPassword: '',
    });

    const [errors, setErrors] = useState<{ username, password,name,category,confirmPassword }>({
        username: '',
        password: '',
        name: '',
        category: '',
        confirmPassword: '',
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({
            ...formData,
            [name]: value,
        });
    };
    const handleSubmit = (event) => {
        event.preventDefault();
        const newErrors = validateForm(formData);
        setErrors(newErrors);
        console.log("Object keys: ", Object.keys(formData))
        if (Object.keys(newErrors).length === 0) {
            const { confirmPassword, ...submitData } = formData
            postUser(submitData);
            console.log('Form submitted successfully!');
            return <Navigate to="/login" />;
        } else {
            console.log(formData);
            console.log(`Form submission failed due to validation errors. ${errors}`);
        }
    };

    const validateForm = (data) => {
        const errors= {username:"",
        password: '',
        name: '',
        confirmPassword: '',
    };
        if (!data.username.trim()) {
            errors.username = 'Username is required';
        }
        if (!data.name.trim()) {
            errors.name = 'Name is required';
        }
        if (!data.password) {
            errors.password = 'Password is required';
        }

        if (data.confirmPassword !== data.password) {
            errors.confirmPassword = 'Passwords do not match';
        }


        Object.keys(errors).length !== 0 ? console.error("Errors: ", errors) : null
        return errors;
    };
    return <form onSubmit={handleSubmit}>
        <label>Username</label>
        <input
            type="text"
            name="username"
            value={formData.username}
            onChange={handleChange}
        />
        <label>Name</label>
        <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}

        />
        <label>Password</label>
        <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
        />
        <label>Confirm Password</label>
        <input
            type="password"
            name="confirmPassword"
            value={formData.confirmPassword}
            onChange={handleChange}
        />
        <button>Sign Up</button>
    </form>
}

export default SignUpPage;