import React, { useEffect } from 'react';
import { Link } from 'react-router';

const ErrorRoute = () => {
     useEffect(() => {
        document.title = "Error";
      }, []);
    
    return (
        <div className='pt-32 md:pt-40 lg:pt-20'>
        
           <div className='text-center flex items-center justify-center mb-10'><img className=' w-[50%] lg:w-[30%]' src="/error.svg" alt="" /></div>
                <div className='text-center'>  <h1 className='font-bold  text-3xl md:text-5xl text-gray-900 -mt-10 mb-4'>404-Page not found</h1></div >
                 <div className='text-center mt-10'>
<Link to="/">
                    <button
                        type="button"
                        className="text-white px-4 h-[35px] lg:px-8 bg-[#176AE5] rounded-xl font-bold lg:text-xl text-sm hover:bg-gray-700 shadow-2xl md:h-[40px] lg:h-[50px]"
                    >
                        Go Back Home
                    </button>
                </Link>

    </div>
        </div>
    );
};

export default ErrorRoute;