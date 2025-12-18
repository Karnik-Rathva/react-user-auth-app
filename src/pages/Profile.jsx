import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

function Profile() {
    const navigate = useNavigate();
    const loggedInUser = JSON.parse(localStorage.getItem("loggedInUser"));
    const users = JSON.parse(localStorage.getItem("users")) || [];

    const [form, setForm] = useState(loggedInUser);
    const [editMode, setEditMode] = useState(false);
    const [error, setError] = useState("");

    // Regex
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const nameRegex = /^[A-Za-z]+(?: [A-Za-z]+)*$/;

    useEffect(() => {
        if (!loggedInUser) {
            navigate("/");
        }
    }, []);

    const handleNameChange = (e) => {
        const { name, value } = e.target;
        if (/^[A-Za-z ]*$/.test(value)) {
            setForm({ ...form, [name]: value });
        }
    };

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const validateForm = () => {
        if (!form.fname || !form.lname || !form.email || !form.age) {
            setError("Required fields cannot be empty");
            return false;
        }

        if (!nameRegex.test(form.fname)) {
            setError("First name should contain only letters");
            return false;
        }

        if (!nameRegex.test(form.lname)) {
            setError("Last name should contain only letters");
            return false;
        }

        if (!emailRegex.test(form.email)) {
            setError("Invalid email format");
            return false;
        }

        if (form.age < 0) {
            setError("Age cannot be negative");
            return false;
        }

        return true;
    };

    const handleUpdate = () => {
        if (!validateForm()) return;

        const updatedUsers = users.map((u) =>
            u.email === loggedInUser.email ? form : u
        );

        localStorage.setItem("users", JSON.stringify(updatedUsers));
        localStorage.setItem("loggedInUser", JSON.stringify(form));

        setEditMode(false);
        setError("");
    };

    const handleDelete = () => {
        const confirmDelete = window.confirm(
            "Are you sure you want to delete your profile?"
        );

        if (!confirmDelete) return;

        const updatedUsers = users.filter(
            (u) => u.email !== loggedInUser.email
        );

        localStorage.setItem("users", JSON.stringify(updatedUsers));
        localStorage.removeItem("loggedInUser");

        navigate("/");
    };

    return (
        <div className="d-flex justify-content-center align-items-center min-vh-100">
            <div className="card p-4 shadow" style={{ width: "420px" }}>
                <h4 className="text-center mb-3">My Profile</h4>

                {error && <div className="alert alert-danger">{error}</div>}

                <input
                    className="form-control mb-2"
                    name="fname"
                    placeholder="First Name"
                    value={form.fname}
                    disabled={!editMode}
                    onChange={handleNameChange}
                />

                <input
                    className="form-control mb-2"
                    name="lname"
                    placeholder="Last Name"
                    value={form.lname}
                    disabled={!editMode}
                    onChange={handleNameChange}
                />


                <input
                    className="form-control mb-2"
                    type="email"
                    name="email"
                    value={form.email}
                    disabled={!editMode}
                    onChange={handleChange}
                />

                <input
                    className="form-control mb-2"
                    type="number"
                    name="age"
                    min="0"
                    value={form.age}
                    disabled={!editMode}
                    onChange={(e) => {
                        const value = e.target.value;
                        if (value === "" || Number(value) >= 0) {
                            setForm({ ...form, age: value });
                        }
                    }}
                />

                <div className="d-flex justify-content-between mt-3">
                    {!editMode ? (
                        <>
                            <button
                                className="btn btn-primary"
                                onClick={() => setEditMode(true)}
                            >
                                Edit Profile
                            </button>

                            <button
                                className="btn btn-danger"
                                onClick={handleDelete}
                            >
                                Delete Profile
                            </button>
                        </>
                    ) : (
                        <>
                            <button
                                className="btn btn-success"
                                onClick={handleUpdate}
                            >
                                Save
                            </button>

                            <button
                                className="btn btn-secondary"
                                onClick={() => {
                                    setForm(loggedInUser);
                                    setEditMode(false);
                                    setError("");
                                }}
                            >
                                Cancel
                            </button>
                        </>
                    )}
                </div>
            </div>
        </div>
    );
}

export default Profile;
