export const handleFormSubmit = (data, setErrors, setShowModal, setData) => {
  const newErrors = {};

  if (!data.firstName.trim()) newErrors.firstName = "This field is required";
  if (!data.lastName.trim()) newErrors.lastName = "This field is required";
  if (!data.email.trim()) newErrors.email = "Please enter a valid email address";else if (
  !/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(data.email)
) {
  newErrors.email = "Please enter a valid email address";
}
  if (!data.message.trim()) newErrors.message = "This field is required";
  if (!data.queryType.trim()) newErrors.queryType = "Please select a query type";
  if (!data.consent) newErrors.consent = "To submit this form, please consent to being contacted";

  setErrors(newErrors);

  if (Object.keys(newErrors).length === 0) {
    console.log("Form submitted successfully:", data);
    setShowModal(true);
    setData({
      firstName: "",
      lastName: "",
      email: "",
      queryType: "",
      message: "",
      consent: false,
    });
  }
};