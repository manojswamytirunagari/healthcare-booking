import React, { useState } from 'react';
import DoctorCard from './components/DoctorCard';
import BookingForm from './components/BookingForm';
import AppointmentList from './components/AppointmentList';
import { Doctor, Appointment } from './types';

const doctors: Doctor[] = [
  {
    id: 1,
    name: 'Dr. Arya',
    specialty: 'Cardiologist',
    available: ['10:00 AM', '11:30 AM', '2:00 PM'],
  },
  {
    id: 2,
    name: 'Dr. Meera',
    specialty: 'Dermatologist',
    available: ['9:00 AM', '1:00 PM', '4:00 PM'],
  },
  {
    id: 3,
    name: 'Dr. Rohan',
    specialty: 'Neurologist',
    available: ['10:30 AM', '3:00 PM', '5:30 PM'],
  },
];

function App() {
  const [selectedDoctor, setSelectedDoctor] = useState<Doctor>(doctors[0]);
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [darkMode, setDarkMode] = useState(false);

  const addAppointment = (newAppt: Appointment) => {
    const conflict = appointments.some(
      (appt) =>
        appt.doctorName === newAppt.doctorName &&
        appt.date === newAppt.date &&
        appt.time === newAppt.time
    );

    if (conflict) {
      setError('Time slot already booked.');
      setMessage('');
      setTimeout(() => setError(''), 3000);
    } else {
      setAppointments([...appointments, newAppt]);
      setMessage('Appointment booked successfully!');
      setError('');
      setTimeout(() => setMessage(''), 3000);
    }
  };

  const cancelAppointment = (index: number) => {
    const updated = [...appointments];
    updated.splice(index, 1);
    setAppointments(updated);
    setMessage('Appointment cancelled.');
    setError('');
    setTimeout(() => setMessage(''), 3000);
  };

  const updateAppointment = (index: number, updated: Appointment) => {
    const updatedList = [...appointments];
    updatedList[index] = updated;
    setAppointments(updatedList);
    setMessage('Appointment updated successfully.');
    setTimeout(() => setMessage(''), 3000);
  };

  const exportAppointmentsAsCSV = () => {
    const headers = ['Doctor Name', 'Specialty', 'Date', 'Time'];
    const rows = appointments.map((a) => [a.doctorName, a.specialty, a.date, a.time]);
    const csvContent =
      'data:text/csv;charset=utf-8,' +
      [headers, ...rows].map((e) => e.join(',')).join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', 'appointments.csv');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div
      className={`${
        darkMode ? 'dark bg-gray-900 text-white' : 'bg-gray-100 text-black'
      } min-h-screen p-6 transition-colors`}
    >
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Healthcare Appointment Booking</h1>
        <button
          onClick={() => setDarkMode(!darkMode)}
          className="px-4 py-1 bg-gray-800 text-white rounded"
        >
          {darkMode ? 'Light Mode' : 'Dark Mode'}
        </button>
      </div>

      {/* Doctor Selection */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
        {doctors.map((doc) => (
          <DoctorCard
            key={doc.id}
            doctor={doc}
            selected={selectedDoctor.id === doc.id}
            onSelect={() => setSelectedDoctor(doc)}
          />
        ))}
      </div>

      {/* Booking Form */}
      <BookingForm
        doctor={selectedDoctor}
        onSubmit={addAppointment}
      />

      {/* Messages */}
      {message && <div className="text-green-600 text-center my-4">{message}</div>}
      {error && <div className="text-red-600 text-center my-4">{error}</div>}

      {/* Appointments List */}
      <AppointmentList
        appointments={appointments}
        onCancel={cancelAppointment}
        onUpdate={updateAppointment}
        onExport={exportAppointmentsAsCSV}
      />
    </div>
  );
}

export default App;
