import { useState } from "react";

function Contactit() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const [errors, setErrors] = useState({});

  // Simple validation
  const validate = () => {
    const errs = {};
    if (!form.name.trim()) errs.name = "Name is required";
    if (!form.email.trim()) errs.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(form.email)) errs.email = "Email is invalid";
    if (!form.phone.trim()) errs.phone = "Phone is required";
    else if (!/^\d{6,15}$/.test(form.phone)) errs.phone = "Phone is invalid";
    if (!form.message.trim()) errs.message = "Message is required";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    alert(`Contact Details:
Name: ${form.name}
Email: ${form.email}
Phone: ${form.phone}
Message: ${form.message}

You can also reach me at:
Email: hn4717064@gmail.com
Phone: 612560774
GitHub: https://github.com/mohamed-hassan1234
    `);

    // Optionally clear form after submission
    setForm({ name: "", email: "", phone: "", message: "" });
    setErrors({});
  };

  return (
    <div className="max-w-lg mx-auto p-6 bg-gray-900 rounded-md shadow-md text-white mt-20">
      <h2 className="text-2xl font-bold mb-6 text-center">Contact Me</h2>
      <form onSubmit={handleSubmit} noValidate>
        <label className="block mb-3">
          <span className="text-sm font-semibold mb-1 block">Name</span>
          <input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            className={`w-full px-4 py-2 rounded-md bg-gray-800 border ${
              errors.name ? "border-red-500" : "border-gray-700"
            } focus:outline-none focus:ring-2 focus:ring-blue-500`}
            placeholder="Your name"
          />
          {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
        </label>

        <label className="block mb-3">
          <span className="text-sm font-semibold mb-1 block">Email</span>
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            className={`w-full px-4 py-2 rounded-md bg-gray-800 border ${
              errors.email ? "border-red-500" : "border-gray-700"
            } focus:outline-none focus:ring-2 focus:ring-blue-500`}
            placeholder="Your email"
          />
          {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
        </label>

        <label className="block mb-3">
          <span className="text-sm font-semibold mb-1 block">Phone</span>
          <input
            type="tel"
            name="phone"
            value={form.phone}
            onChange={handleChange}
            className={`w-full px-4 py-2 rounded-md bg-gray-800 border ${
              errors.phone ? "border-red-500" : "border-gray-700"
            } focus:outline-none focus:ring-2 focus:ring-blue-500`}
            placeholder="Your phone number"
          />
          {errors.phone && <p className="text-red-500 text-sm mt-1">{errors.phone}</p>}
        </label>

        <label className="block mb-4">
          <span className="text-sm font-semibold mb-1 block">Message</span>
          <textarea
            name="message"
            value={form.message}
            onChange={handleChange}
            rows={5}
            className={`w-full px-4 py-2 rounded-md bg-gray-800 border ${
              errors.message ? "border-red-500" : "border-gray-700"
            } focus:outline-none focus:ring-2 focus:ring-blue-500`}
            placeholder="Your message"
          />
          {errors.message && <p className="text-red-500 text-sm mt-1">{errors.message}</p>}
        </label>

        <button
          type="submit"
          className="w-full py-3 bg-blue-600 hover:bg-blue-700 rounded-md font-semibold transition-colors"
        >
          Send Message
        </button>
      </form>
    </div>
  );
}

export default Contactit;
