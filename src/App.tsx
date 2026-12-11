
import { useState } from "react";

import {
  useForm,
  useFieldArray,
  Controller,
} from "react-hook-form";

import type { SubmitHandler } from "react-hook-form";

import {
  Plus,
  Trash2,
  Pencil,
  Users,
  RotateCcw,
} from "lucide-react";

import FormInput from "./components/FormInput";
import AddressSection from "./components/AddressSection";

import type {
  EmployeeFormData,
  Employee,
} from "./types/employee";

const initialValues: EmployeeFormData = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  age: 18,
  department: "",
  gender: "",
  skills: [{ skill: "" }],
  address: {
    street: "",
    city: "",
    state: "",
    pincode: "",
  },
};

function App() {
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [successMessage, setSuccessMessage] = useState("");

  const {
    register,
    handleSubmit,
    control,
    reset,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<EmployeeFormData>({
    defaultValues: initialValues,
    mode: "onBlur",
  });

  // Dynamic skills
  const {
    fields,
    append,
    remove,
  } = useFieldArray({
    control,
    name: "skills",
  });

  // Submit handler
  const onSubmit: SubmitHandler<EmployeeFormData> = async (data) => {
    setSuccessMessage("");

    // Remove empty skills
    const cleanedData = {
      ...data,
      skills: data.skills.filter(
        (item) => item.skill.trim() !== ""
      ),
    };

    if (editingId !== null) {
      setEmployees((previous) =>
        previous.map((employee) =>
          employee.id === editingId
            ? { ...cleanedData, id: editingId }
            : employee
        )
      );

      setSuccessMessage("Employee updated successfully!");
    } else {
      const newEmployee: Employee = {
        ...cleanedData,
        id: Date.now(),
      };

      setEmployees((previous) => [
        ...previous,
        newEmployee,
      ]);

      setSuccessMessage("Employee registered successfully!");
    }

    reset(initialValues);
    setEditingId(null);
  };

  // Edit employee
  const handleEdit = (employee: Employee) => {
    setEditingId(employee.id);

    reset({
      firstName: employee.firstName,
      lastName: employee.lastName,
      email: employee.email,
      phone: employee.phone,
      age: employee.age,
      department: employee.department,
      gender: employee.gender,
      skills: employee.skills.length
        ? employee.skills
        : [{ skill: "" }],
      address: { ...employee.address },
    });

    setSuccessMessage("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Delete employee
  const handleDelete = (id: number) => {
    setEmployees((previous) =>
      previous.filter((employee) => employee.id !== id)
    );

    if (editingId === id) {
      reset(initialValues);
      setEditingId(null);
    }
  };

  // Reset form
  const handleReset = () => {
    reset(initialValues);
    setEditingId(null);
    setSuccessMessage("");
  };

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-8">

      <div className="max-w-5xl mx-auto space-y-8">

        {/* Header */}
        <div className="flex items-center gap-3">
          <div className="bg-blue-600 text-white p-3 rounded-xl">
            <Users size={28} />
          </div>

          <div>
            <h1 className="text-2xl font-bold text-gray-900">
              Employee Management
            </h1>

            <p className="text-gray-500 text-sm">
              React + TypeScript + React Hook Form
            </p>
          </div>
        </div>

        {/* Form Card */}
        <div className="bg-white shadow-sm border rounded-2xl p-5 md:p-8">

          <h2 className="text-xl font-semibold mb-6">
            {editingId !== null
              ? "Edit Employee"
              : "Employee Registration"}
          </h2>

          {successMessage && (
            <div className="bg-green-100 text-green-700 p-3 rounded-lg mb-5">
              {successMessage}
            </div>
          )}

          <form
            onSubmit={handleSubmit(onSubmit)}
            className="space-y-6"
          >

            {/* Personal Information */}
            <section className="space-y-4">

              <h3 className="font-semibold text-gray-800">
                Personal Information
              </h3>

              <div className="grid md:grid-cols-2 gap-4">

                <FormInput<EmployeeFormData>
                  name="firstName"
                  label="First Name"
                  placeholder="Enter first name"
                  register={register}
                  error={errors.firstName?.message}
                  rules={{
                    required: "First name is required",
                    minLength: {
                      value: 3,
                      message: "Minimum 3 characters",
                    },
                  }}
                />

                <FormInput<EmployeeFormData>
                  name="lastName"
                  label="Last Name"
                  placeholder="Enter last name"
                  register={register}
                  error={errors.lastName?.message}
                  rules={{
                    required: "Last name is required",
                  }}
                />

                <FormInput<EmployeeFormData>
                  name="email"
                  label="Email"
                  type="email"
                  placeholder="example@gmail.com"
                  register={register}
                  error={errors.email?.message}
                  rules={{
                    required: "Email is required",
                    pattern: {
                      value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                      message: "Invalid email address",
                    },
                  }}
                />

                <FormInput<EmployeeFormData>
                  name="phone"
                  label="Phone"
                  placeholder="10 digit mobile number"
                  register={register}
                  error={errors.phone?.message}
                  rules={{
                    required: "Phone is required",
                    pattern: {
                      value: /^\d{10}$/,
                      message: "Enter valid 10 digit number",
                    },
                  }}
                />

                <FormInput<EmployeeFormData>
                  name="age"
                  label="Age"
                  type="number"
                  register={register}
                  error={errors.age?.message}
                  rules={{
                    valueAsNumber: true,
                    required: "Age is required",
                    min: {
                      value: 18,
                      message: "Minimum age is 18",
                    },
                  }}
                />

                {/* Controller for Department */}
                <div>
                  <label className="block text-sm font-medium mb-1">
                    Department
                  </label>

                  <Controller
                    name="department"
                    control={control}
                    rules={{
                      required: "Select a department",
                    }}
                    render={({ field }) => (
                      <select
                        {...field}
                        className="w-full border rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500"
                      >
                        <option value="">
                          Select Department
                        </option>

                        <option value="IT">IT</option>
                        <option value="HR">HR</option>
                        <option value="Finance">Finance</option>
                        <option value="Marketing">Marketing</option>
                      </select>
                    )}
                  />

                  {errors.department && (
                    <p className="text-red-500 text-sm">
                      {errors.department.message}
                    </p>
                  )}
                </div>

              </div>

              {/* Gender */}
              <div>
                <label className="block text-sm font-medium mb-2">
                  Gender
                </label>

                <div className="flex gap-6">

                  {["Male", "Female", "Other"].map((gender) => (
                    <label
                      key={gender}
                      className="flex items-center gap-2 text-sm"
                    >
                      <input
                        type="radio"
                        value={gender}
                        {...register("gender", {
                          required: "Select gender",
                        })}
                      />

                      {gender}
                    </label>
                  ))}

                </div>

                {errors.gender && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.gender.message}
                  </p>
                )}
              </div>

            </section>

            {/* Dynamic Skills */}
            <section className="border rounded-xl p-5 space-y-4">

              <div className="flex justify-between items-center">

                <h3 className="font-semibold">
                  Skills
                </h3>

                <button
                  type="button"
                  onClick={() => append({ skill: "" })}
                  className="flex items-center gap-2 bg-blue-600 text-white px-3 py-2 rounded-lg text-sm hover:bg-blue-700"
                >
                  <Plus size={16} />
                  Add Skill
                </button>

              </div>

              {fields.map((field, index) => (
                <div
                  key={field.id}
                  className="flex items-start gap-2"
                >

                  <div className="flex-1">
                    <input
                      placeholder={`Skill ${index + 1}`}
                      {...register(`skills.${index}.skill`, {
                        required: "Enter a skill",
                      })}
                      className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
                    />

                    {errors.skills?.[index]?.skill && (
                      <p className="text-red-500 text-sm">
                        {errors.skills[index]?.skill?.message}
                      </p>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => remove(index)}
                    disabled={fields.length === 1}
                    className="p-2 text-red-500 hover:bg-red-50 rounded-lg disabled:opacity-30"
                    aria-label={`Remove skill ${index + 1}`}
                  >
                    <Trash2 size={20} />
                  </button>

                </div>
              ))}

            </section>

            {/* Nested Address Component */}
            <AddressSection
              register={register}
              errors={errors}
            />

            {/* Buttons */}
            <div className="flex flex-wrap gap-3 pt-3">

              <button
                type="submit"
                disabled={isSubmitting}
                className="flex-1 bg-blue-600 text-white px-5 py-3 rounded-lg hover:bg-blue-700 disabled:opacity-50"
              >
                {isSubmitting
                  ? "Saving..."
                  : editingId !== null
                    ? "Update Employee"
                    : "Register Employee"}
              </button>

              <button
                type="button"
                onClick={handleReset}
                className="flex items-center gap-2 border px-5 py-3 rounded-lg hover:bg-gray-100"
              >
                <RotateCcw size={16} />
                Reset
              </button>

            </div>

          </form>
        </div>

        {/* Employee List */}
        <div className="bg-white border shadow-sm rounded-2xl p-5 md:p-8">

          <h2 className="text-xl font-semibold mb-5">
            Registered Employees ({employees.length})
          </h2>

          {employees.length === 0 ? (
            <p className="text-gray-500 text-center py-8">
              No employees registered yet.
            </p>
          ) : (

            <div className="space-y-4">

              {employees.map((employee) => (

                <div
                  key={employee.id}
                  className="border rounded-xl p-4 flex flex-col md:flex-row justify-between gap-4"
                >

                  <div className="space-y-1">

                    <h3 className="font-semibold text-gray-900">
                      {employee.firstName} {employee.lastName}
                    </h3>

                    <p className="text-sm text-gray-500">
                      {employee.email}
                    </p>

                    <p className="text-sm text-gray-500">
                      {employee.department} | {employee.age} years
                    </p>

                    <p className="text-sm text-gray-500">
                      {employee.address.city}, {employee.address.state}
                    </p>

                    <div className="flex flex-wrap gap-2 pt-2">
                      {employee.skills.map((item, index) => (
                        <span
                          key={`${item.skill}-${index}`}
                          className="bg-blue-50 text-blue-700 px-2 py-1 rounded text-xs"
                        >
                          {item.skill}
                        </span>
                      ))}
                    </div>

                  </div>

                  <div className="flex gap-2">

                    <button
                      type="button"
                      onClick={() => handleEdit(employee)}
                      className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg"
                      aria-label="Edit employee"
                    >
                      <Pencil size={18} />
                    </button>

                    <button
                      type="button"
                      onClick={() => handleDelete(employee.id)}
                      className="p-2 text-red-600 hover:bg-red-50 rounded-lg"
                      aria-label="Delete employee"
                    >
                      <Trash2 size={18} />
                    </button>

                  </div>

                </div>

              ))}

            </div>

          )}

        </div>

      </div>
    </div>
  );
}

export default App;
