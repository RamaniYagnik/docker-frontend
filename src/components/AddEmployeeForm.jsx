import React, { useState,useEffect } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import axios from "axios";

export default function EmployeeDashboard() {
  const [isOpen, setIsOpen] = useState(false);
  const [employees, setEmployees] = useState([]);
  const [serverError, setServerError] = useState("");


  // Toast
  const showToast = (msg, type = "success") => {
    const bg = type === "success" ? "bg-green-600" : "bg-red-600";
    const toast = document.createElement("div");
    toast.className = `${bg} text-white px-4 py-2 rounded shadow-lg fixed top-4 right-4 z-50 animate-bounce`;
    toast.innerText = msg;


    document.body.appendChild(toast);
    setTimeout(() => toast.remove(), 2500);
  };


  // Fetch employees from backend
  const getEmployees = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/all");
      setEmployees(res.data);
    } catch (error) {
      console.error(error);
    }
  };


  useEffect(() => {
    getEmployees();
  }, []);


  const formik = useFormik({
    initialValues: {
      name: "",
      email: "",
      phone: "",
      profession: "",
    },
    validationSchema: Yup.object({
      name: Yup.string().required("Name is required"),
      email: Yup.string().email("Invalid email").required("Email is required"),
      phone: Yup.string().matches(/^[0-9]{10}$/, "Phone must be 10 digits").required("Phone number is required"),
      profession: Yup.string().required("Profession is required"),
    }),


    onSubmit: async (values, { resetForm }) => {
      try {
        setServerError("");


        await axios.post("http://localhost:5000/api/add", values);


        showToast("Employee added successfully", "success");


        resetForm(); // CLEAR FIELDS
        setIsOpen(false);
        getEmployees();
      } catch (err) {
        const msg = err.response?.data?.message || "Server error";
        showToast(msg, "error");
        setServerError(msg);
      }
    },
  });

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-3xl mx-auto bg-white shadow-lg rounded-xl p-6">
        <h1 className="text-2xl font-bold mb-4">Employee Dashboard</h1>

        <button
          onClick={() => setIsOpen(true)}
          className="px-4 py-2 bg-blue-600 text-white rounded-lg shadow hover:bg-blue-700"
        >
          Add Employee
        </button>

        {/* Employee List */}
        <div className="mt-6">
          {employees.length === 0 ? (
            <p className="text-gray-500">No employees added yet.</p>
          ) : (
            <ul className="space-y-3">
              {employees.map((emp, i) => (
                <li key={i} className="p-4 bg-gray-200 rounded-lg shadow">
                  <p><strong>Name:</strong> {emp.name}</p>
                  <p><strong>Email:</strong> {emp.email}</p>
                  <p><strong>Phone:</strong> {emp.phone}</p>
                  <p><strong>Profession:</strong> {emp.profession}</p>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      {/* Modal */}
      {isOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center">
          <div className="bg-white p-6 rounded-xl shadow-lg w-96 relative">
            <h2 className="text-xl font-semibold mb-4">Add Employee</h2>

            <form onSubmit={formik.handleSubmit} className="space-y-4">
              <div>
                <label className="font-medium">Name</label>
                <input
                  type="text"
                  name="name"
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  value={formik.values.name}
                  className="w-full p-2 border rounded"
                />
                {formik.touched.name && formik.errors.name && (
                  <p className="text-red-500 text-sm">{formik.errors.name}</p>
                )}
              </div>

              <div>
                <label className="font-medium">Email</label>
                <input
                  type="email"
                  name="email"
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  value={formik.values.email}
                  className="w-full p-2 border rounded"
                />
                {formik.touched.email && formik.errors.email && (
                  <p className="text-red-500 text-sm">{formik.errors.email}</p>
                )}
              </div>

              <div>
                <label className="font-medium">Phone Number</label>
                <input
                  type="text"
                  name="phone"
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  value={formik.values.phone}
                  className="w-full p-2 border rounded"
                />
                {formik.touched.phone && formik.errors.phone && (
                  <p className="text-red-500 text-sm">{formik.errors.phone}</p>
                )}
              </div>

              <div>
                <label className="font-medium">Profession</label>
                <input
                  type="text"
                  name="profession"
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  value={formik.values.profession}
                  className="w-full p-2 border rounded"
                />
                {formik.touched.profession && formik.errors.profession && (
                  <p className="text-red-500 text-sm">{formik.errors.profession}</p>
                )}
              </div>

              <div className="flex justify-end gap-3 mt-4">
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  className="px-4 py-2 bg-gray-400 text-white rounded-lg"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-green-600 text-white rounded-lg"
                >
                  Save
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
