import React, { useState } from 'react';
import { Doctor, Appointment } from '../types';

interface Props {
  doctor: Doctor;
  onSubmit: (appointment: Appointment) => void;
}

const BookingForm = ({ doctor, onSubmit }: Props) => {
  const [patientName, setPatientName] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({ patientName, doctorName: doctor.name, date, time });
    setPatientName('');
    setDate('');
    setTime('');
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white p-6 rounded shadow mb-6 dark:bg-gray-800">
      <h2 className="text-2xl font-bold mb-4">Book an Appointment</h2>

      <div className="mb-4">
        <label className="block mb-1">Patient Name</label>
        <input
          type="text"
          value={patientName}
          onChange={(e) => setPatientName(e.target.value)}
          required
          className="w-full border rounded px-3 py-2 text-black"
        />
      </div>

      <div className="mb-4">
        <label className="block mb-1">Date</label>
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          required
          className="w-full border rounded px-3 py-2 text-black"
        />
      </div>

      <div className="mb-4">
        <label className="block mb-1">Time</label>
        <select
          value={time}
          onChange={(e) => setTime(e.target.value)}
          required
          className="w-full border rounded px-3 py-2 text-black"
        >
          <option value="">Select Time</option>
          {doctor.available.map((t, idx) => (
            <option key={idx} value={t}>
              {t}
            </option>
          ))}
        </select>
      </div>

      <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded">
        Book Appointment
      </button>
    </form>
  );
};

export default BookingForm;
