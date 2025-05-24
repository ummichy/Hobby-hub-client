import React, { useEffect, useState } from 'react';
import Slider from '../Components/Slider';
import { useLoaderData } from 'react-router';
import FeaturedGroups from '../Components/FeaturedGroups';
import TopHobbiesStats from '../Components/TopHobbiesStats';
import ValuesAndVision from '../Components/ValuesAndVision';

const Home = () => {
  const [theme, setTheme] = useState('light');

  useEffect(() => {
    document.title = "HOBBYHUB | Home";

    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) setTheme(savedTheme);
  }, []);

  useEffect(() => {
    localStorage.setItem('theme', theme);
  }, [theme]);

  const create = useLoaderData();
  console.log(create);

  const toggleTheme = () => {
    setTheme(prev => (prev === 'light' ? 'dark' : 'light'));
  };

  const lightStyles = {
    backgroundColor: '#fff',
    color: '#000',
    minHeight: '100vh',
    transition: 'all 0.3s ease',
  };

  const darkStyles = {
    backgroundColor: '#121212',
    color: '#fff',
    minHeight: '100vh',
    transition: 'all 0.3s ease',
  };

  return (
    <div style={theme === 'light' ? lightStyles : darkStyles}>
     
      <div style={{ padding: '1rem', textAlign: 'right' }}>
        <label style={{ position: 'relative', display: 'inline-block', width: 50, height: 24 }}>
          <input
            type="checkbox"
            checked={theme === 'dark'}
            onChange={toggleTheme}
            style={{ opacity: 0, width: 0, height: 0 }}
          />
       
          <span
            style={{
              position: 'absolute',
              cursor: 'pointer',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              backgroundColor: theme === 'dark' ? '#2196F3' : '#ccc',
              transition: '.4s',
              borderRadius: 24,
            }}
          />
      
          <span
            style={{
              position: 'absolute',
              content: '""',
              height: 18,
              width: 18,
              left: theme === 'dark' ? 26 : 4,
              bottom: 3,
              backgroundColor: 'white',
              transition: '.4s',
              borderRadius: '50%',
            }}
          />
        </label>
      </div>

      <Slider />
      <FeaturedGroups />
      <TopHobbiesStats />
      <ValuesAndVision />
    </div>
  );
};

export default Home;
