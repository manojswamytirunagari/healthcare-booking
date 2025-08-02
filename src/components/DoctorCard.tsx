import React from 'react';
import { Doctor } from '../types';

interface Props {
  doctor: Doctor;
  onSelect: () => void;
  selected: boolean;
}

const DoctorCard = ({ doctor, onSelect, selected }: Props) => {
  return (
    <div
      className={`bg-white dark:bg-gray-800 border rounded p-4 shadow cursor-pointer transition-colors duration-300 ${
        selected ? 'border-blue-500' : ''
      }`}
      onClick={onSelect}
    >
      <h3 className="text-lg font-bold text-black dark:text-white mb-2">{doctor.name}</h3>
      <p className="text-black dark:text-white mb-1">{doctor.specialty}</p>
      <p className="text-black dark:text-white text-sm">{doctor.available.join(', ')}</p>
    </div>
  );
};

export default DoctorCard;