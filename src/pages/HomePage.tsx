import React, { useEffect, useState } from 'react';
import { Doctor } from '../types';
import { Link } from 'react-router-dom';

const HomePage = () => {
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [search, setSearch] = useState('');

  useEffect(() => {
    fetch('/doctors.json')
      .then(res => res.json())
      .then(data => setDoctors(data));
  }, []);

  const filtered = doctors.filter(d =>
    d.name.toLowerCase().includes(search.toLowerCase()) ||
    d.specialization.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="container">
      <h1>Find a Doctor</h1>
      <input
        type="text"
        placeholder="Search by name or specialization..."
        value={search}
        onChange={e => setSearch(e.target.value)}
      />
      <div className="grid">
        {filtered.map(doc => (
          <Link to={`/doctor/${doc.id}`} key={doc.id} className="card">
            <img src={doc.image} alt={doc.name} />
            <h2>{doc.name}</h2>
            <p>{doc.specialization}</p>
            <span className={`status ${doc.availability.replace(/\s/g, '').toLowerCase()}`}>
              {doc.availability}
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default HomePage;
