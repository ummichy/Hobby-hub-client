import React, { useEffect } from 'react';
import Navbar from '../Components/Navbar';
import Footer from '../Components/Footer';

const Privacy = () => {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <>
    <Navbar></Navbar>
    <div className="max-w-4xl mx-auto p-6 bg-white shadow-md my-20 rounded-lg ">
      <h1 className="text-3xl font-bold mb-4">Privacy Policy</h1>
      <p className="mb-4">
        HobbyHub values user privacy and ensures the protection of personal information. This policy explains how data is handled:
      </p>
      <ul className="list-disc list-inside space-y-2">
        <li>Collected information includes name, email, and group activity history.</li>
        <li>Data is used to provide and enhance group features and services.</li>
        <li>Personal information is never sold or shared without permission.</li>
        <li>Strong security measures are in place to protect user data.</li>
        <li>Users can request updates or deletion of their data at any time.</li>
        <li>Cookies may be used to improve user experience and analyze usage.</li>
      </ul>
      <p className="mt-4 text-sm text-gray-500">
        Last updated: {new Date().toLocaleDateString()}
      </p>
    </div>
    <Footer></Footer>
    </>
  );
};

export default Privacy;
