export type Doctor = {
  id: number;
  name: string;
  specialty: string;
  available: string[];
};

export type Appointment = {
  patientName: string;
  doctorName: string;
  date: string;
  time: string;
  specialty?: string;
};
