import React, { useEffect } from 'react';
import Navbar from '../Components/Navbar';
import Footer from '../Components/Footer';

const Terms = () => {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <>
    <Navbar></Navbar>
    <div className="max-w-4xl mx-auto p-6 bg-white shadow-md my-20 rounded-lg">
      <h1 className="text-3xl font-bold mb-4">Terms & Conditions</h1>
      <p className="mb-4">
        These Terms and Conditions govern the use of the HobbyHub platform. By accessing or using HobbyHub, users agree to the following terms:
      </p>
      <ul className="list-disc list-inside space-y-2">
        <li>Group creation and participation must follow community guidelines and respect others.</li>
        <li>Users are responsible for keeping their account details secure and updated.</li>
        <li>Admins may remove inappropriate content or users violating group rules.</li>
        <li>HobbyHub may update features or policies without prior notice.</li>
        <li>All activities must comply with local laws and online safety standards.</li>
        <li>Using false identity or spam behavior may result in account suspension.</li>
      </ul>
      <p className="mt-4 text-sm text-gray-500">
        Last updated: {new Date().toLocaleDateString()}
      </p>
    </div>
    <Footer></Footer>
    </>
  );
};

export default Terms;
