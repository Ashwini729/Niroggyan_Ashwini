import React, { useState } from 'react';
import { useParams } from 'react-router-dom';

const AppointmentForm = () => {
  const { id } = useParams();
  const [form, setForm] = useState({ name: '', email: '', datetime: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="form-container">
      {submitted ? (
        <h2>Appointment booked! We’ll contact you shortly.</h2>
      ) : (
        <>
          <h2>Book Appointment</h2>
          <form onSubmit={handleSubmit}>
            <input name="name" placeholder="Your Name" onChange={handleChange} required />
            <input name="email" type="email" placeholder="Email" onChange={handleChange} required />
            <input name="datetime" type="datetime-local" onChange={handleChange} required />
            <button type="submit">Confirm Booking</button>
          </form>
        </>
      )}
    </div>
  );
};

export default AppointmentForm;
