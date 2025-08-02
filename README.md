Healthcare Appointment Booking System – README
Project Overview
This project is a responsive Healthcare Appointment Booking Interface built using React with TypeScript and Tailwind CSS. The application allows users to browse available doctors, book appointments based on selected date and time, and manage bookings effectively.

It includes essential features like real-time conflict prevention, booking confirmation, cancellation with confirmation modal, filtering, sorting, pagination, dark mode toggle, and appointment export to CSV. This project was developed as part of a frontend assignment to demonstrate practical skills in building an interactive web interface.

Deployment
The project is deployed using Vercel for demonstration and testing purposes.

You can access the live application at:

https://healthcare-booking-omega.vercel.app/

Features
Doctor listing with specialization, availability, and time slots.

Real-time search and sort of doctors by name or specialization.

Responsive booking form with input validation.

Prevents booking if a doctor is already booked at the selected date and time.

View, edit, or cancel existing appointments.

Confirmation modal before cancellation.

Dark mode toggle across the application.

Pagination for doctor listings and appointments.

Export appointments list to CSV.

Local storage persistence of appointments and dark mode state.

Technologies Used
React with TypeScript

Tailwind CSS

HTML5 and modern JavaScript (ES6+)

LocalStorage for persistent client-side state management

How to Run Locally
Ensure Node.js and npm are installed on your machine.

Clone the repository from GitHub.

Navigate into the project folder.

Run npm install to install dependencies.

Run npm run dev or npm start to start the development server.

Open the browser and visit http://localhost:5173 (or the port shown in your terminal).

Deployment
The project is deployed using Vercel for demonstration and testing purposes. The deployed application can be accessed at the provided Vercel URL.

Folder Structure
src/components: Reusable React components such as DoctorCard, BookingForm, AppointmentList, ConfirmModal.

src/pages: Main application logic and routing.

src/types.ts: Type definitions for doctors and appointments.

index.tsx: Main entry point for the React application.

Notes
All appointment-related data is stored in local storage to simulate a backend database.

The design is fully responsive and works well across mobile and desktop devices.

The project is modular and can be easily extended with backend support using Node.js or Express in the future.

Developer
This project was developed as part of a frontend assignment to demonstrate real-world React and TypeScript usage, as well as UI/UX design practices using Tailwind CSS.
