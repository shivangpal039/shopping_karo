import { useState } from "react";
import { registerUser } from "./api/auth.js";
import { Link, useNavigate } from "react-router-dom";

function Register() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({

    username: "",
    email: "",
    password: "",
    mobile: "",
    fullname: {
      firstname: "",
      middlename:"",
      lastname: "",
    },
    address:{
      houseNo:"",
      street:"",
      area:"",
      city:"",
      district:"",
      state:"",
      pinCode:"",
      country:""
    }
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === "firstname" || name === "lastname" ||name ==="middlename") {
      setFormData((prev) => ({
        ...prev,
        fullname: {
          ...prev.fullname,
          [name]: value,
        },
      }));
    }
    if (name ==="houseNo" || name ==="street" || name === "area" || name === "city" ||  name === "district" || name === "state" || name === "pinCode" || name === "country") {

      setFormData((prev) => ({
        ...prev,
        address :{
          ...prev.address,
          [name] : value,
        }
      }))
      
    } 
    
  else {
      setFormData((prev) => ({
        ...prev,
        [name]: value,
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);
    setError("");
    setMessage("");

    try {
      const res = await registerUser(formData);

<<<<<<< HEAD
=======
      console.log(res.data);

>>>>>>> 2fd0472cb1bc40a0fff3d4e47e9b9b90feafd6cf
      setMessage(res.data.message || "Registration successful 🎉");

      // optional redirect after 1.5 sec
      setTimeout(() => {
        navigate("/login");
      }, 1500);

    } catch (err) {
<<<<<<< HEAD
=======
      console.log(err.response?.data);

>>>>>>> 2fd0472cb1bc40a0fff3d4e47e9b9b90feafd6cf
      setError(
        err.response?.data?.message ||
        "Registration failed"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <div className="w-full max-w-md bg-white shadow-xl rounded-2xl p-8">

        <h1 className="text-3xl font-bold text-center mb-6">
          Create Account
        </h1>

        {/* SUCCESS MESSAGE */}
        {message && (
          <div className="mb-4 bg-green-100 text-green-700 px-3 py-2 rounded-lg text-sm">
            {message}
          </div>
        )}

        {/* ERROR MESSAGE */}
        {error && (
          <div className="mb-4 bg-red-100 text-red-600 px-3 py-2 rounded-lg text-sm">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">

          <div className="flex gap-3">
            <input
              name="firstname"
              placeholder="First Name"
              onChange={handleChange}
              className="w-1/3 border rounded-lg px-4 py-2"
            />

            <input 
            type="text"
            name="middlename"
            placeholder="Middle Name"
            onChange={handleChange}
            className="w-1/3 border rounded-lg px-4 py-2 "
            />

            <input
              name="lastname"
              placeholder="Last Name"
              onChange={handleChange}
              className="w-1/3 border rounded-lg px-4 py-2"
            />
          </div>

          <input
            name="username"
            placeholder="Username"
            onChange={handleChange}
            className="w-full border rounded-lg px-4 py-2"
          />

          <input
            name="email"
            type="email"
            placeholder="Email"
            onChange={handleChange}
            className="w-full border rounded-lg px-4 py-2"
          />

          <input
            name="mobile"
            placeholder="Mobile"
            onChange={handleChange}
            className="w-full border rounded-lg px-4 py-2"
          />

          <div
          className="w-full"
          >
            <div
            className="w-full py-2 gap-2 flex"
            >
            <input type="text"
            onChange={handleChange}
            name="houseNo"
            placeholder="House No."
            className="w-1/3 border rounded-lg px-4 py-2"
            />      
            <input type="text"
            name="street"
            placeholder="Street"
            onChange={handleChange}
            className="w-2/3 border rounded-lg px-4 py-2"
            />
            </div> 

            <div
            className="w-full py-2 flex gap-2"
            >

            <input type="text" 
            name="area"
            placeholder="Area"
            onChange={handleChange}
            className="w-1/2 border rounded-lg px-4 py-2"
            />
            <input type="text"
            name="city"
            placeholder="City"
            onChange={handleChange}
            className="w-1/2 border rounded-lg px-4 py-2"
            />
            </div>

            <div
            className="w-full py-2 flex gap-2"
            >

            <input type="text" 
            name="district"
            placeholder="District"
            onChange={handleChange}
            className="w-1/2 border rounded-lg px-4 py-2"
            />
            <input type="text"
            name="state"
            placeholder="State"
            onChange={handleChange}
            className="w-1/2 border rounded-lg px-4 py-2"
            />
            </div>

            <div
            className="w-full py-2 flex gap-2"
            >

            <input type="text" 
            name="pinCode"
            placeholder="Pincode"
            onAbort={handleChange}
            className="w-1/2 border rounded-lg px-4 py-2"
            />
            <input type="text"
            name="country"
            placeholder="Country"
            onChange={handleChange}
            className="w-1/2 border rounded-lg px-4 py-2"
            />
            </div>
          </div>

          <input
            name="password"
            type="password"
            placeholder="Password"
            onChange={handleChange}
            className="w-full border rounded-lg px-4 py-2"
          />

          <button
            disabled={loading}
            className={`w-full py-2 rounded-lg text-white transition ${
              loading
                ? "bg-gray-400 cursor-not-allowed"
                : "bg-blue-600 hover:bg-blue-700"
            }`}
          >
            {loading ? "Registering..." : "Register"}
          </button>
        </form>

        <p className="text-center text-sm mt-5">
          Already have an account?{" "}
          <Link className="text-blue-600" to="/login">
            Login
          </Link>
        </p>
      </div>
    </div>
  );
}

export default Register;