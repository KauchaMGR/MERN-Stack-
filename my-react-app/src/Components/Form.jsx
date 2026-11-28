import React, { useState } from 'react';

const INITIAL_STATE = {
  name: '',
  email: '',
  password: '',
  role: 'developer', // 1. Dropdown default
  avatar: null,      // 2. File upload
  hobbies: [],
  address: {         // 3. Nested object
    city: '',
    zip: '',
  },
};

function Form() {
  const [formData, setFormData] = useState(INITIAL_STATE);

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Submitted Data:', formData);
    alert(
      `Name: ${formData.name}\n` +
      `Role: ${formData.role}\n` +
      `City: ${formData.address.city}\n` +
      `File: ${formData.avatar ? formData.avatar.name : 'No file selected'}\n` +
      `Hobbies: ${formData.hobbies.join(', ') || 'None'}`
    );
  };

  const handleChange = (e) => {
    const { name, value, type, checked, files } = e.target;

    // 1. Handle Checkboxes (Array)
    if (type === 'checkbox') {
      setFormData((prev) => ({
        ...prev,
        [name]: checked
          ? [...prev[name], value]
          : prev[name].filter((item) => item !== value),
      }));
      return;
    }

    // 2. Handle File Uploads
    if (type === 'file') {
      setFormData((prev) => ({
        ...prev,
        [name]: files[0] || null, // Grabs the first selected file
      }));
      return;
    }

    // 3. Handle Nested Objects (e.g., name="address.city")
    if (name.includes('.')) {
      const [parentKey, childKey] = name.split('.');
      setFormData((prev) => ({
        ...prev,
        [parentKey]: {
          ...prev[parentKey], // Keep existing sibling keys (like zip)
          [childKey]: value,  // Update only the changed child key
        },
      }));
      return;
    }

    // 4. Handle Standard Inputs (text, email, password, select dropdowns)
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  return (
    <div className="mt-10">
      <form
        onSubmit={handleSubmit}
        className="mx-auto max-w-md rounded-lg bg-white p-6 shadow-md"
      >
        {/* Standard Text Input */}
        <div className="mb-4">
          <label htmlFor="name" className="mb-2 block font-semibold text-gray-700">
            Name:
          </label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            className="w-full rounded-md border border-gray-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* 1. Dropdown Menu (<select>) */}
        <div className="mb-4">
          <label htmlFor="role" className="mb-2 block font-semibold text-gray-700">
            Role:
          </label>
          <select
            id="role"
            name="role"
            value={formData.role}
            onChange={handleChange}
            className="w-full rounded-md border border-gray-300 bg-white px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="developer">Developer</option>
            <option value="designer">Designer</option>
            <option value="manager">Product Manager</option>
          </select>
        </div>

        {/* 2. Nested Object Inputs (Dot Notation in name) */}
        <div className="mb-4 grid grid-cols-2 gap-4">
          <div>
            <label htmlFor="city" className="mb-2 block font-semibold text-gray-700">
              City:
            </label>
            <input
              type="text"
              id="city"
              name="address.city"
              value={formData.address.city}
              onChange={handleChange}
              className="w-full rounded-md border border-gray-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div>
            <label htmlFor="zip" className="mb-2 block font-semibold text-gray-700">
              Zip Code:
            </label>
            <input
              type="text"
              id="zip"
              name="address.zip"
              value={formData.address.zip}
              onChange={handleChange}
              className="w-full rounded-md border border-gray-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>

        {/* 3. File Upload (Note: Do NOT pass a value prop to file inputs) */}
        <div className="mb-4">
          <label htmlFor="avatar" className="mb-2 block font-semibold text-gray-700">
            Profile Picture:
          </label>
          <input
            type="file"
            id="avatar"
            name="avatar"
            accept="image/*"
            onChange={handleChange}
            className="w-full text-sm text-gray-600 file:mr-4 file:rounded-md file:border-0 file:bg-blue-50 file:px-4 file:py-2 file:font-semibold file:text-blue-700 hover:file:bg-blue-100"
          />
        </div>

        {/* Checkboxes */}
        <div className="mb-4">
          <span className="mb-2 block font-semibold text-gray-700">Hobbies:</span>
          <div className="space-y-2">
            {['Reading', 'Traveling', 'Coding'].map((hobby) => (
              <label key={hobby} className="flex items-center gap-2 text-gray-700">
                <input
                  type="checkbox"
                  name="hobbies"
                  value={hobby}
                  checked={formData.hobbies.includes(hobby)}
                  onChange={handleChange}
                />
                {hobby}
              </label>
            ))}
          </div>
        </div>

        <button
          type="submit"
          className="rounded-md bg-blue-500 px-4 py-2 text-white hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          Submit
        </button>
      </form>
    </div>
  );
}

export default Form;
