import { useState } from "react";
import SuccessModal from "../component/modal";
import { handleFormSubmit } from "../component/handlesummit";

const Form = () => {
  const [data, setData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    queryType: "",
    message: "",
    consent: false,
  });

  const [errors, setErrors] = useState({});
  const [showModal, setShowModal] = useState(false);
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setData({ ...data, [name]: type === "checkbox" ? checked : value });

    if (errors[name]) {
      setErrors({ ...errors, [name]: "" });
    }
  };
    const onSubmit = (e) => {
    e.preventDefault();
    handleFormSubmit(data, setErrors, setShowModal, setData);
  };

  return (
    <div className=" flex items-center justify-center">
      <SuccessModal show={showModal} onClose={() => setShowModal(false)} />
      <div className="bg-white rounded-xl p-8 w-full max-w-2xl shadow-lg">
        <form className="space-y-4" onSubmit={onSubmit} noValidate>
          <h2 className="text-3xl font-semibold text-gray-800 mb-8 text-left">
            Contact Us
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label
                htmlFor="firstName"
                className="block text-sm font-medium text-gray-700 mb-2 text-left"
              >
                First Name *
              </label>
              <input
                type="text"
                id="firstName"
                value={data.firstName}
                name="firstName"
                onChange={handleChange}
                className={`w-full px-4 py-2 border border-gray-300 rounded-md focus:border-teal-600 hover:cursor-pointer focus:outline-none transition ${
                  errors.firstName
                    ? "border-red-500 focus:border-red-500"
                    : "border-gray-300 focus:border-teal-600"
                }`}
                required
              />
              {errors.firstName && (
                <p className="text-red-500 text-sm mt-1 text-left">
                  {errors.firstName}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="lastName"
                className="block text-sm font-medium text-gray-700 mb-2 text-left"
              >
                Last Name *
              </label>
              <input
                type="text"
                id="lastName"
                name="lastName"
                value={data.lastName}
                onChange={handleChange}
                className={`w-full px-4 py-2 border border-gray-300 rounded-md focus:border-teal-600 hover:cursor-pointer focus:outline-none transition ${
                  errors.lastName
                    ? "border-red-500 focus:border-red-500"
                    : "border-gray-300 focus:border-teal-600"
                }`}
                required
              />
              {errors.lastName && (
                <p className="text-red-500 text-sm mt-1 text-left">
                  {errors.lastName}
                </p>
              )}
            </div>
          </div>

          <div>
            <label
              htmlFor="email"
              className="block text-sm font-medium text-gray-700 mb-2 text-left"
            >
              Email Address *
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={data.email}
              onChange={handleChange}
              className={`w-full px-4 py-2 border border-gray-300 rounded-md focus:border-teal-600 hover:cursor-pointer focus:outline-none transition ${
                errors.email
                  ? "border-red-500 focus:border-red-500"
                  : "border-gray-300 focus:border-teal-600"
              }`}
              required
            />
            {errors.email && (
              <p className="text-red-500 text-sm mt-1 text-left">
                {errors.email}
              </p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2 text-left">
              Query Type *
            </label>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div
                className={`flex items-center border rounded-md p-3 cursor-pointer ${
                  data.queryType === "general"
                    ? "border-teal-600 bg-teal-50"
                    : "border-gray-300 hover:border-teal-400"
                }`}
              >
                <input
                  type="radio"
                  id="generalEnquiry"
                  name="queryType"
                  value="general"
                  checked={data.queryType === "general"}
                  onChange={handleChange}
                  className="h-4 w-4 text-teal-600 accent-teal-600"
                />
                <label htmlFor="generalEnquiry" className="ml-3">
                  General Enquiry
                </label>
              </div>
              <div
                className={`flex items-center border rounded-md p-3 cursor-pointer ${
                  data.queryType === "support"
                    ? " border-teal-600 bg-teal-50"
                    : "border-gray-300 hover:border-teal-400"
                }`}
              >
                <input
                  type="radio"
                  id="supportRequest"
                  name="queryType"
                  value="support"
                  checked={data.queryType === "support"}
                  onChange={handleChange}
                  className="h-4 w-4 text-teal-600 accent-teal-600 "
                />
                <label htmlFor="supportRequest" className="ml-3">
                  Support Request
                </label>
              </div>
            </div>
            {errors.queryType && (
              <p className="text-red-500 text-sm mt-1 text-left">
                {errors.queryType}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="message"
              className="block text-sm font-medium text-gray-700 mb-2 text-left"
            >
              Message *
            </label>
            <textarea
              id="message"
              rows="4"
              name="message"
              value={data.message}
              onChange={handleChange}
              className={`w-full px-4 py-2 border border-gray-300 rounded-md focus:border-teal-600 hover:cursor-pointer focus:outline-none resize-none transition ${
                errors.message
                  ? "border-red-500 focus:border-red-500"
                  : "border-gray-300 focus:border-teal-600"
              }`}
              required
            ></textarea>
            {errors.message && (
              <p className="text-red-500 text-sm mt-1 text-left">
                {errors.message}
              </p>
            )}
          </div>

          <div className="flex items-center">
            <input
              type="checkbox"
              id="consent"
              name="consent"
              checked={data.consent}
              onChange={handleChange}
              className="h-4 w-4 text-teal-600 rounded accent-teal-600 transition hover:cursor-pointer"
            />
            <label
              htmlFor="consent"
              className="ml-2 text-sm text-gray-600 text-left"
            >
              I consent to being contacted by the team *
            </label>
          </div>
          {errors.consent && (
            <p className="text-red-500 text-sm mt-1 text-left">
              {errors.consent}
            </p>
          )}
          <button
            type="submit"
            className="w-full bg-teal-600 text-white py-3 px-4 rounded-md hover:bg-teal-700 transition-colors duration-200"
          >
            Submit
          </button>
        </form>
      </div>
    </div>
  );
};

export default Form;
