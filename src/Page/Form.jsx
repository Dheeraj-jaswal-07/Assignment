import React, { useState } from "react";
import { v4 as uuid } from "uuid";
import { toast } from "react-toastify";

const Form = () => {
  // Error states
  const [errors, setErrors] = useState({
    name: false,
    email: false,
    age: false,
    isRadio: false,
    isCheck: false,
    isDepartment: false,
    isAccept: false,
  });

  // Form Fields
  const [items, setItems] = useState([]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [age, setAge] = useState("");
  const [isRadio, setIsRadio] = useState("");
  const [isCheck, setIsCheck] = useState([]);
  const [isDepartment, setIsDepartment] = useState("");
  const [isAccept, setIsAccept] = useState(false);

  // Other states
  const [showDeleteModal, setShowDeleteModal] = useState(null);
  const [showViewModal, setShowViewModal] = useState(null);
  const [isEditMode, setIsEditMode] = useState(false);
  const [editId, setEditId] = useState(null);

  // Arrays
  const skills = ["HTML", "CSS", "React", "JavaScript", "Tailwind"];
  const departments = ["Open Source", "HR", "IT", "MoogleLabs", "Bugraptors"];

  // Handlers
  const handleCheckChange = (e) => {
    const { checked, value } = e.target;
    const updatedSkills = checked
      ? [...isCheck, value]
      : isCheck.filter((skill) => skill !== value);

    setIsCheck(updatedSkills);

    setErrors((prev) => ({
      ...prev,
      isCheck: updatedSkills.length === 0,
    }));
  };

  const validateFields = () => {
    let isValid = true;
    const newErrors = {
      name: false,
      email: false,
      age: false,
      isRadio: false,
      isCheck: false,
      isDepartment: false,
      isAccept: false,
    };

    if (name.trim() === "") {
      newErrors.name = true;
      isValid = false;
    }

    if (email.trim() === "") {
      newErrors.email = "Email is required";
      isValid = false;
    }

    if (age.trim() === "") {
      newErrors.age = "Age is required";
      isValid = false;
    }

    if (isRadio.trim() === "") {
      newErrors.isRadio = "Please choose at least one gender";
      isValid = false;
    }

    if (isCheck.length === 0) {
      newErrors.isCheck = "Please choose at least one skill";
      isValid = false;
    }

    if (isDepartment.trim() === "") {
      newErrors.isDepartment = "Please choose a department";
      isValid = false;
    }

    if (!isAccept) {
      newErrors.isAccept = "Please agree to continue";
      isValid = false;
    }

    setErrors(newErrors);
    return isValid;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validateFields()) return;

    if (isEditMode) {
      // UPDATE
      const updatedItems = items.map(
        (item) =>
          item.id === editId && {
            ...item,
            name,
            email,
            age,
            isRadio,
            isCheck,
            isDepartment,
            isAccept,
          }
      );
      setItems(updatedItems);
      toast.success("Data Updated Successfully");
      setIsEditMode(false);
      setEditId(null);
    } else {
      // ADD
      const newItem = {
        id: uuid(),
        name,
        email,
        age,
        isRadio,
        isCheck,
        isDepartment,
      };
      setItems([...items, newItem]);
      toast.success("Data Added Successfully");
    }

    // Clear form
    setName("");
    setEmail("");
    setAge("");
    setIsRadio("");
    setIsCheck([]);
    setIsDepartment("");
    setIsAccept(false);
  };

  const handleDelete = (id) => {
    setItems(items.filter((item) => item.id !== id));
    toast.success("Data Deleted Successfully");
    setShowDeleteModal(null);
  };

  const handleEdit = (item) => {
    setIsEditMode(true);
    setEditId(item.id);
    setName(item.name);
    setEmail(item.email);
    setAge(item.age);
    setIsRadio(item.isRadio);
    setIsCheck(item.isCheck);
    setIsDepartment(item.isDepartment);

    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div>
      <div className="min-h-screen flex items-center justify-center bg-gray-100 m-4">
        <form
          onSubmit={handleSubmit}
          className="bg-white shadow-lg rounded-xl p-6 w-full max-w-md space-y-4"
        >
          <h2 className="text-2xl font-semibold text-center text-gray-700">
            {isEditMode ? "Edit Employee" : "Employee Registration"}
          </h2>

          {/* Name */}
          <div>
            <label className="text-sm font-medium text-gray-600">
              Employee Name*
            </label>
            <input
              type="text"
              pattern="[A-Za-z\s]+"
              title="Only letters and spaces are allowed"
              placeholder="Enter your name"
              maxLength={20}
              minLength={5}
              className="mt-1 w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-0"
              value={name}
              onChange={(e) => {
                const value = e.target.value;
                setName(value);
                setErrors((prev) => ({
                  ...prev,
                  name: value.trim() === "",
                }));
              }}
            />
            {errors.name && (
              <p className="text-red-500 text-sm">Name is Required</p>
            )}
          </div>

          {/* Email */}
          <div>
            <label className="text-sm font-medium text-gray-600">
              Email Address*
            </label>
            <input
              type="email"
              maxLength={40}
              minLength={5}
              placeholder="Enter your email"
              className="mt-1 w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-0"
              value={email}
              onChange={(e) => {
                const value = e.target.value;
                setEmail(value);
                setErrors((prev) => ({
                  ...prev,
                  email: value.trim() === "",
                }));
              }}
            />
            {errors.email && (
              <p className="text-red-500 text-sm">Email is Required</p>
            )}
          </div>

          {/* Age */}
          <div>
            <label className="text-sm font-medium text-gray-600">Age</label>
            <input
              type="number"
              min={0}
              placeholder="Enter age"
              className="mt-1 w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-0"
              value={age}
              pattern="^\d+$"
              title="Only positive numbers are allowed"
              onChange={(e) => {
                const value = e.target.value;
                setAge(value);
                setErrors((prev) => ({
                  ...prev,
                  age: value.trim() === "",
                }));
              }}
            />
            {errors.age && (
              <p className="text-red-500 text-sm">Age is Required</p>
            )}
          </div>
          {/* Gender */}
          <div>
            <label className="text-sm font-medium text-gray-600">Gender</label>
            <div className="flex gap-4">
              {["Male", "Female", "Other"].map((g) => (
                <label key={g} className="flex items-center gap-2">
                  <input
                    type="radio"
                    name="gender"
                    value={g}
                    checked={isRadio === g}
                    onChange={(e) => {
                      setIsRadio(e.target.value);
                      setErrors((prev) => ({ ...prev, isRadio: false }));
                    }}
                  />
                  {g}
                </label>
              ))}
            </div>
            {errors.isRadio && (
              <p className="text-red-500 text-sm">Gender is Required</p>
            )}
          </div>

          {/* Skills */}
          <div>
            <label className="text-sm font-medium text-gray-600 mb-1">
              Skills
            </label>
            <div className="grid grid-cols-2 gap-2">
              {skills.map((skill) => (
                <label key={skill} className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    value={skill}
                    checked={isCheck.includes(skill)}
                    onChange={handleCheckChange}
                  />
                  {skill}
                </label>
              ))}
            </div>
            {errors.isCheck && (
              <p className="text-red-500 text-sm">Skill is Required</p>
            )}
          </div>

          {/* Department */}
          <div>
            <label className="text-sm font-medium text-gray-600">
              Department
            </label>
            <select
              value={isDepartment}
              onChange={(e) => {
                setIsDepartment(e.target.value);
                setErrors((prev) => ({
                  ...prev,
                  isDepartment: e.target.value.trim() === "",
                }));
              }}
              className="mt-1 w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:border-0 focus:ring-blue-500"
            >
              <option value="" disabled>
                Select Department
              </option>
              {departments.map((dept) => (
                <option key={dept} value={dept}>
                  {dept}
                </option>
              ))}
            </select>
            {errors.isDepartment && (
              <p className="text-red-500 text-sm">Department is Required</p>
            )}
          </div>

          {/* Accept */}
          <div>
            <label className="flex items-start gap-2 text-sm text-gray-600">
              <input
                type="checkbox"
                checked={isAccept}
                onChange={(e) => {
                  setIsAccept(e.target.checked);
                  setErrors((prev) => ({
                    ...prev,
                    isAccept: !e.target.checked,
                  }));
                }}
              />
              I agree to the company policy and confirm all information is
              accurate.
            </label>
            {errors.isAccept && (
              <p className="text-red-500 text-sm">Please Click to Continue</p>
            )}
          </div>

          {/* Submit */}
          <button
            type="submit"
            className={`${
              isAccept
                ? "w-full bg-blue-600 text-white py-2 rounded-lg font-medium  transition cursor-pointer"
                : "w-full bg-gray-600 text-white py-2 rounded-lg font-medium  transition cursor-pointer"
            }`}
          >
            {isEditMode ? "Update" : "Submit"}
          </button>
          {isEditMode ? (
            <button
              className="px-3 py-2 w-full border rounded bg-red-500 text-white"
              onClick={() => {
                toast.warning('Edit is Cancelled')
                setIsEditMode(null);
                setName("");
                setEmail("");
                setAge("");
                setIsRadio("");
                setIsCheck([]);
                setIsDepartment("");
                setIsAccept(false);
              }}
            >
              Cancel
            </button>
          ) : (
            ""
          )}
        </form>
      </div>

      {/* Table */}
      <div className="flex w-full justify-center mb-10">
        <div className="flex flex-col ">
          <p className="text-center text-3xl font-bold py-4">
            Employee Information
          </p>

          <table className="w-full max-w-6xl border border-gray-300 text-left">
            <thead className="bg-gray-100">
              <tr>
                <th className="border px-4 py-2">Sr No</th>
                <th className="border px-4 py-2">Employee Name</th>
                <th className="border px-4 py-2">Email</th>
                <th className="border px-4 py-2">Age</th>
                <th className="border px-4 py-2">Gender</th>
                <th className="border px-4 py-2">Skills</th>
                <th className="border px-4 py-2">Dept</th>
                <th className="border px-4 py-2">Actions</th>
              </tr>
            </thead>
            <tbody>
              {items.length === 0 ? (
                <tr>
                  <td
                    colSpan="8"
                    className="text-center py-4 text-gray-500 font-medium text-3xl"
                  >
                    No Data is here to show
                  </td>
                </tr>
              ) : (
                items.map((item, i) => (
                  <tr key={item.id}>
                    <td className="border px-4 py-2">{i + 1}</td>
                    <td className="border px-4 py-2">{item.name}</td>
                    <td className="border px-4 py-2">{item.email}</td>
                    <td className="border px-4 py-2">{item.age}</td>
                    <td className="border px-4 py-2">{item.isRadio}</td>
                    <td className="border px-4 py-2">
                      {item.isCheck.join(", ")}
                    </td>
                    <td className="border px-4 py-2">{item.isDepartment}</td>
                    <td className="border px-4 items-center justify-center py-2 flex gap-2">
                      <button
                        className="px-3 py-1 border rounded bg-green-500 text-white"
                        onClick={() => setShowViewModal(item.id)}
                      >
                        View
                      </button>
                      <button
                        className="px-3 py-1 border rounded bg-blue-500 text-white"
                        onClick={() => handleEdit(item)}
                      >
                        Edit
                      </button>
                      <button
                        className="px-3 py-1 border rounded bg-red-500 text-white"
                        onClick={() => setShowDeleteModal(item.id)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* View Modal */}
      {showViewModal && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center">
          <div className="bg-white p-6 rounded-xl flex flex-col">
            <h2 className="text-xl font-bold mb-4">Employee Details</h2>
            {items
              .filter((item) => item.id === showViewModal)
              .map((item) => (
                <div key={item.id} className="space-y-2">
                  <p>
                    <b>Name:</b> {item.name}
                  </p>
                  <p>
                    <b>Email:</b> {item.email}
                  </p>
                  <p>
                    <b>Age:</b> {item.age}
                  </p>
                  <p>
                    <b>Gender:</b> {item.isRadio}
                  </p>
                  <p>
                    <b>Skills:</b> {item.isCheck.join(", ")}
                  </p>
                  <p>
                    <b>Department:</b> {item.isDepartment}
                  </p>
                </div>
              ))}
            <button
              className="mt-5 bg-green-700 text-white px-7 py-2 rounded cursor-pointer"
              onClick={() => setShowViewModal(null)}
            >
              Okay
            </button>
          </div>
        </div>
      )}

      {/* Delete Modal */}
      {showDeleteModal &&
        items
          .filter((item) => item.id === showDeleteModal)
          .map((item) => (
            <div
              key={item.id}
              className="fixed inset-0 bg-black/40 flex items-center justify-center"
            >
              <div className="flex bg-white flex-col items-center justify-center gap-2 border p-5">
                <p className="text-xl text-red-500">
                  Are you sure to delete{" "}
                  <span className="text-blue-500 text-2xl">{item.name}</span>{" "}
                  details?
                </p>
                <div className="flex gap-2 my-5">
                  <button
                    className="border bg-green-500 text-white px-10 rounded-lg py-2"
                    onClick={() => handleDelete(item.id)}
                  >
                    Yes
                  </button>
                  <button
                    className="border bg-red-500 text-white px-7 rounded-lg py-2"
                    onClick={() => setShowDeleteModal(null)}
                  >
                    Cancel
                  </button>
                </div>
              </div>
            </div>
          ))}
    </div>
  );
};

export default Form;
