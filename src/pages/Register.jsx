import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import bcrypt from "bcryptjs";

function Register() {
    const [form, setForm] = useState({
        fname: "",
        lname: "",
        dob: "",
        age: "",
        sex: "",
        email: "",
        password: "",
    });

    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState("");

    const navigate = useNavigate();

    // Regex
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const nameRegex = /^[A-Za-z]+(?: [A-Za-z]+)*$/;

    // Password rules
    const rules = {
        length: password.length >= 6,
        upper: /[A-Z]/.test(password),
        lower: /[a-z]/.test(password),
        number: /\d/.test(password),
        special: /[@$!%*#?&]/.test(password),
    };

    // Allow only letters and space while typing (BEST UX)
    const handleNameChange = (e) => {
        const { name, value } = e.target;
        if (/^[A-Za-z ]*$/.test(value)) {
            setForm({ ...form, [name]: value });
        }
    };

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleRegister = (e) => {
        e.preventDefault();

        const { fname, lname, dob, age, sex, email } = form;

        // Empty check
        if (!fname || !lname || !dob || !age || !sex || !email || !password) {
            setError("All fields are required");
            return;
        }

        // Name validation
        if (!nameRegex.test(fname)) {
            setError("First name should contain only letters");
            return;
        }

        if (!nameRegex.test(lname)) {
            setError("Last name should contain only letters");
            return;
        }

        // Email validation
        if (!emailRegex.test(email)) {
            setError("Please enter a valid email address");
            return;
        }

        // Password validation
        if (
            !rules.length ||
            !rules.upper ||
            !rules.lower ||
            !rules.number ||
            !rules.special
        ) {
            setError("Password does not meet all requirements");
            return;
        }

        const users = JSON.parse(localStorage.getItem("users")) || [];
        if (users.find((u) => u.email === email)) {
            setError("User already exists");
            return;
        }

        // Hash password (frontend demo)
        const hashedPassword = bcrypt.hashSync(password, 8);

        const newUser = {
            ...form,
            password: hashedPassword,
        };

        users.push(newUser);
        localStorage.setItem("users", JSON.stringify(users));

        navigate("/");
    };

    return (
        <div className="d-flex justify-content-center align-items-center min-vh-100">
            <div className="card p-4 shadow" style={{ width: "420px" }}>
                <h4 className="text-center mb-3">Register</h4>

                {error && <div className="alert alert-danger">{error}</div>}

                <form onSubmit={handleRegister}>
                    <input
                        className="form-control mb-2"
                        name="fname"
                        placeholder="First Name"
                        value={form.fname}
                        onChange={handleNameChange}
                    />

                    <input
                        className="form-control mb-2"
                        name="lname"
                        placeholder="Last Name"
                        value={form.lname}
                        onChange={handleNameChange}
                    />

                    <input
                        className="form-control mb-2"
                        type="date"
                        name="dob"
                        onChange={handleChange}
                    />

                    <input
                        className="form-control mb-2"
                        type="number"
                        name="age"
                        placeholder="Age"
                        min="1"
                        onChange={handleChange}
                    />

                    <select
                        className="form-control mb-2"
                        name="sex"
                        onChange={handleChange}
                    >
                        <option value="">Select Sex</option>
                        <option>Male</option>
                        <option>Female</option>
                        <option>Other</option>
                    </select>

                    <input
                        className="form-control mb-2"
                        type="email"
                        name="email"
                        placeholder="Email"
                        onChange={handleChange}
                    />

                    {/* Password field */}
                    <div className="input-group mb-2">
                        <input
                            type={showPassword ? "text" : "password"}
                            className="form-control"
                            placeholder="Password"
                            value={password}
                            onChange={(e) => {
                                setPassword(e.target.value);
                                setForm({ ...form, password: e.target.value });
                            }}
                        />
                        <span
                            className="input-group-text"
                            style={{ cursor: "pointer" }}
                            onClick={() => setShowPassword(!showPassword)}
                        >
                            {showPassword ? "🙈" : "👁️"}
                        </span>
                    </div>

                    {/* Password rules UI */}
                    <ul className="list-unstyled small mb-3">
                        <li className={rules.length ? "text-success" : "text-danger"}>
                            {rules.length ? "✔" : "✖"} At least 6 characters
                        </li>
                        <li className={rules.upper ? "text-success" : "text-danger"}>
                            {rules.upper ? "✔" : "✖"} One uppercase letter
                        </li>
                        <li className={rules.lower ? "text-success" : "text-danger"}>
                            {rules.lower ? "✔" : "✖"} One lowercase letter
                        </li>
                        <li className={rules.number ? "text-success" : "text-danger"}>
                            {rules.number ? "✔" : "✖"} One number
                        </li>
                        <li className={rules.special ? "text-success" : "text-danger"}>
                            {rules.special ? "✔" : "✖"} One special character (@$!%*#?&)
                        </li>
                    </ul>

                    <button className="btn btn-success w-100">Register</button>
                </form>

                <p className="text-center mt-3">
                    Already registered? <Link to="/">Login</Link>
                </p>
            </div>
        </div>
    );
}

export default Register;
