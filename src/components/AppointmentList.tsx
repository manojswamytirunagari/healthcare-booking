import React, { useState } from 'react';
import { Appointment } from '../types';

interface Props {
  appointments: Appointment[];
  onCancel: (index: number) => void;
  onUpdate: (index: number, updated: Appointment) => void;
  onExport: () => void;
}

const ITEMS_PER_PAGE = 5;

const AppointmentList = ({ appointments, onCancel, onUpdate, onExport }: Props) => {
  const [editingIndex, setEditingIndex] = useState<number | null>(null);
  const [edited, setEdited] = useState<Appointment>({ patientName: '', doctorName: '', date: '', time: '' });

  // Filtering and sorting state
  const [filterText, setFilterText] = useState('');
  const [sortKey, setSortKey] = useState<'patientName' | 'doctorName' | 'date' | 'time'>('date');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc');

  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);

  const handleEdit = (index: number) => {
    setEditingIndex(index);
    setEdited({ ...appointments[index] });
  };

  const handleSave = () => {
    if (editingIndex !== null) {
      // Check for conflict ignoring the currently edited appointment itself
      const conflict = appointments.some((appt, idx) =>
        idx !== editingIndex &&
        appt.doctorName === edited.doctorName &&
        appt.date === edited.date &&
        appt.time === edited.time
      );

      if (conflict) {
        alert('Time slot already booked for this doctor.');
        return;
      }

      onUpdate(editingIndex, edited);
      setEditingIndex(null);
    }
  };

  // Filter appointments by patientName or doctorName
  const filteredAppointments = appointments.filter((appt) =>
    appt.patientName.toLowerCase().includes(filterText.toLowerCase()) ||
    appt.doctorName.toLowerCase().includes(filterText.toLowerCase())
  );

  // Sort filtered appointments by selected key and order
  const sortedAppointments = filteredAppointments.sort((a, b) => {
    const aValue = a[sortKey].toLowerCase();
    const bValue = b[sortKey].toLowerCase();
    if (aValue < bValue) return sortOrder === 'asc' ? -1 : 1;
    if (aValue > bValue) return sortOrder === 'asc' ? 1 : -1;
    return 0;
  });

  // Pagination calculations
  const totalPages = Math.ceil(sortedAppointments.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const paginatedAppointments = sortedAppointments.slice(startIndex, startIndex + ITEMS_PER_PAGE);

  // Change page handler
  const goToPage = (page: number) => {
    if (page >= 1 && page <= totalPages) setCurrentPage(page);
  };

  return (
    <div className="bg-white dark:bg-gray-800 p-6 rounded shadow mt-6">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-bold">Appointments</h2>
        <button
          onClick={onExport}
          className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded"
        >
          Export CSV
        </button>
      </div>

      {/* Filter and Sort Controls */}
      <div className="mb-4 flex flex-col md:flex-row md:items-center md:justify-between gap-2">
        <input
          type="text"
          placeholder="Search patient or doctor..."
          value={filterText}
          onChange={(e) => {
            setFilterText(e.target.value);
            setCurrentPage(1); // Reset to page 1 on filter change
          }}
          className="border rounded px-3 py-1 text-black dark:text-white"
        />
        <div>
          <label htmlFor="sort" className="mr-2">Sort by:</label>
          <select
            id="sort"
            value={sortKey}
            onChange={(e) => setSortKey(e.target.value as any)}
            className="border rounded px-2 py-1 text-black dark:text-white"
          >
            <option value="patientName">Patient Name</option>
            <option value="doctorName">Doctor Name</option>
            <option value="date">Date</option>
            <option value="time">Time</option>
          </select>
          <button
            onClick={() => setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc')}
            className="ml-2 px-2 py-1 border rounded text-black dark:text-white"
            aria-label="Toggle sort order"
          >
            {sortOrder === 'asc' ? '↑' : '↓'}
          </button>
        </div>
      </div>

      {paginatedAppointments.length === 0 ? (
        <p className="text-gray-600 dark:text-gray-300">No appointments booked.</p>
      ) : (
        <ul>
          {paginatedAppointments.map((appt, index) => {
            const absoluteIndex = startIndex + index;
            return (
              <li
                key={absoluteIndex}
                className="mb-4 p-4 rounded border shadow bg-gray-100 dark:bg-gray-700 text-black dark:text-white"
              >
                {editingIndex === absoluteIndex ? (
                  <div className="space-y-2">
                    <input
                      type="text"
                      value={edited.patientName}
                      onChange={(e) => setEdited({ ...edited, patientName: e.target.value })}
                      className="w-full border px-2 py-1 rounded text-black"
                      required
                    />
                    <input
                      type="date"
                      value={edited.date}
                      onChange={(e) => setEdited({ ...edited, date: e.target.value })}
                      className="w-full border px-2 py-1 rounded text-black"
                      required
                    />
                    <input
                      type="text"
                      value={edited.time}
                      onChange={(e) => setEdited({ ...edited, time: e.target.value })}
                      className="w-full border px-2 py-1 rounded text-black"
                      required
                    />
                    <div className="flex gap-2">
                      <button
                        onClick={handleSave}
                        className="bg-blue-500 text-white px-3 py-1 rounded"
                      >
                        Save
                      </button>
                      <button
                        onClick={() => setEditingIndex(null)}
                        className="bg-gray-500 text-white px-3 py-1 rounded"
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                ) : (
                  <>
                    <p><strong>Patient:</strong> {appt.patientName}</p>
                    <p><strong>Doctor:</strong> {appt.doctorName}</p>
                    <p><strong>Date:</strong> {appt.date}</p>
                    <p><strong>Time:</strong> {appt.time}</p>
                    <div className="flex gap-4 mt-2">
                      <button
                        onClick={() => handleEdit(absoluteIndex)}
                        className="text-yellow-600 hover:underline"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => onCancel(absoluteIndex)}
                        className="text-red-600 hover:underline"
                      >
                        Cancel
                      </button>
                    </div>
                  </>
                )}
              </li>
            );
          })}
        </ul>
      )}

      {/* Pagination Controls */}
      {totalPages > 1 && (
        <div className="flex justify-center gap-2 mt-4">
          <button
            onClick={() => goToPage(currentPage - 1)}
            disabled={currentPage === 1}
            className="px-3 py-1 border rounded disabled:opacity-50"
          >
            Prev
          </button>
          {[...Array(totalPages)].map((_, i) => {
            const pageNum = i + 1;
            return (
              <button
                key={pageNum}
                onClick={() => goToPage(pageNum)}
                className={`px-3 py-1 border rounded ${pageNum === currentPage ? 'bg-blue-500 text-white' : ''}`}
              >
                {pageNum}
              </button>
            );
          })}
          <button
            onClick={() => goToPage(currentPage + 1)}
            disabled={currentPage === totalPages}
            className="px-3 py-1 border rounded disabled:opacity-50"
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
};

export default AppointmentList;
