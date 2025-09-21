import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { fetchUsers } from "../services/userServices";
import { usecontext } from "../App";

function LoginPage() {
    const [formData, setFormData] = useState({
        username: '',
        password: '',
    });
    const [userList, setUserList] = useState<any>([]);
    useEffect(() => {
        async function loadUsers() {
            const userList = await fetchUsers();
            setUserList(userList);
        }
        loadUsers();
    }, []);
    const [errors, setErrors] = useState<any>({});

    const { setLoggedIn, setUser } = usecontext();

    const navigate = useNavigate();

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({
            ...formData,
            [name]: value,
        });
    };
    const handleSubmit = (d) => {
        d.preventDefault();
        const { loguser, errors } = validateForm(formData);
        setErrors(errors);
        if (Object.keys(errors).length === 0) {
            setLoggedIn(true);
            setUser(loguser);
            navigate("/")
        } else {
            console.log(errors);
            console.log('Form submission failed due to validation errors.', errors);
        }
    };
    const validateForm = (d) => {
        const errors = {};
        var loguser = {};
        if (!d.username.trim()) {
            errors.username = 'Username is required';
        } else {
            const matchedUser = userList.find((user) => user.username === d.username);
            if (!matchedUser) {
                errors.username = 'No such user';
            } else {
                loguser = matchedUser;
            }
        }
        if (!d.password) {
            errors.password = 'Password is required';
        } else if (d.password !== loguser.password) {
            errors.password = 'Incorrect password';
        }
        return { loguser, errors };
    };
    return <form onSubmit={handleSubmit}>
        <label>Username</label>
        <input
            type="text"
            name="username"
            value={formData.username}
            onChange={handleChange}
        />
        {errors.username && <p>{errors.username}</p>}
        <label>Password</label>
        <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
        />
        {errors.password && <p>{errors.password}</p>}
        <button>Login</button>
    </form>
}

export default LoginPage;