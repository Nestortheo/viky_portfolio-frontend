import React, { useState } from 'react';


const Contact = () => {

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [status, setStatus] = useState(null);

   // Handle input changes
  const handleChange = (e) => {
    
    const { name, value } = e.target;
    
    console.log('Name:', name);  // Logs the input field's name (e.g., "email")
    console.log('Value:', value);  // Logs the value the user typed in the input field
    
    setFormData((prevData) => {
      //console.log('Prev Data Inside setFormData:', prevData);  // Logs prevData inside setFormData

      return {
          ...prevData,  // Copies over all previous values from formData
          [name]: value  // Updates the specific field with new value (e.g., email: "user@example.com")
      };
    });
  };

  /* Handle Form Submition */
  const handleSubmit = async (e) => {
  e.preventDefault();
  console.log('Form submission started');
  console.log('Form data:', formData);

  try {
    const response = await fetch('http://localhost:8000/api/contact/', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(formData)
    });
    console.log('Fetch completed, status:', response.status);

    const data = await response.json();
    console.log('Response JSON:', data);

    if (response.ok) {
      console.log('Message sent successfully!');
      setStatus('Message sent successfully!');
      setFormData({ name: '', email: '', message: '' });
    }
    else {
      console.error('Failed to send message:', data);
      setStatus('Failed to send message.');
    }
  }
  catch (error) {
    console.error('Network or server error:', error);
    setStatus('An error occurred. Please try again later.');
  }

  console.log('Form submission handler finished');
};


  return (
    <div className="container mt-5">
      <h2>Contact Us</h2>
      <form onSubmit = {handleSubmit}>

        {/* Name Field */}
        <div className = "mb-3">
          <label htmlFor="name" className="form-label">Name</label>
          <input
           type="text"
           id="name"
           name="name" 
           className="form-control"
           value = {formData.name}
           onChange = {handleChange}
           required 
           />
        </div>

         {/* Email Field */}
        <div className = "mb-3">
          <label htmlFor = "email" className = "form-label">Email</label>
          <input
           type ="email"
           id="email" 
           name="email" 
           className="form-control"
           value = {formData.email}
           onChange = {handleChange}
           required 
           /> 
        </div>

        {/* Message Field */}
        <div className = "mb-3">
          <label htmlFor="message" className="form-label">Message</label>
          <textarea 
           id="message"
           name="message"
           rows="4" 
           className = "form-control" 
           value = {formData.message}
           onChange = {handleChange}
           required
           />
        </div>

        {/* Submit Button */}
        <button type="submit" className="btn btn-primary">Submit</button>
      </form>

      {/* ✅ Status Message */}
      {status && <div className="alert alert-info mt-3">{status}</div>}
    </div>
  );
};

export default Contact;