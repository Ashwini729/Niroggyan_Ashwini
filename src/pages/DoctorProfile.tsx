import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Doctor } from '../types';

const DoctorProfile = () => {
  const { id } = useParams();
  const [doctor, setDoctor] = useState<Doctor | null>(null);

  useEffect(() => {
    fetch('/doctors.json')
      .then(res => res.json())
      .then(data => {
        const found = data.find((d: Doctor) => d.id === id);
        setDoctor(found || null);
      });
  }, [id]);

  if (!doctor) return <div>Loading...</div>;

  return (
    <div className="profile">
      <img src={doctor.image} alt={doctor.name} />
      <h2>{doctor.name}</h2>
      <p><strong>Specialization:</strong> {doctor.specialization}</p>
      <p><strong>Availability:</strong> {doctor.availability}</p>
      <h3>Schedule</h3>
      <ul>
        {doctor.schedule.map((s, i) => (
          <li key={i}>{s}</li>
        ))}
      </ul>
      <Link to={`/book/${doctor.id}`} className="btn">Book Appointment</Link>
    </div>
  );
};

export default DoctorProfile;
