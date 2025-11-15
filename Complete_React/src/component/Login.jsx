import { useState } from "react";
import { useNavigate } from "react-router-dom";


const Login = ({ setIsAuth }) => {
  const navigate = useNavigate()
  const [user, setUser] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (user.trim() !== "") {
      setIsAuth(true);
      navigate('/todo')
    }
  };

  return (
    <div className="p-10">
      <h2 className="text-2xl mb-4">Login Page</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter username"
          className="border p-2"
          onChange={(e) => setUser(e.target.value)}
        />

        <button className="block mt-4 bg-blue-500 text-white px-4 py-2">
          Login
        </button>
      </form>
    </div>
  );
};

export default Login;
