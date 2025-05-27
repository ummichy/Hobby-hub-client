 import { FaFacebookF, FaTwitter, FaLinkedinIn } from "react-icons/fa";
import { Link } from "react-router";
import { FaHandHoldingHeart } from "react-icons/fa";

 const Footer = () => {
   return (
     <footer className="bg-gray-900 text-gray-300 py-20 ">
      <div className="container mx-auto">
<div className="flex flex-col lg:flex-row lg:justify-between lg:items-center lg:px-20">
  <div className="mb-8 lg:mb-0">
    <div className="flex gap-2 items-center justify-center lg:justify-start">
 <h1 className="text-5xl "><FaHandHoldingHeart /></h1>
                     <h1 className="md:text-3xl text-2xl font-bold">HOBBY-HUB</h1>
    </div>
    <div className="text-center lg:text-start">
       <p className="mt-2 text-sm text-gray-400">
             Connecting hobby enthusiasts and communities locally.
           </p>
             <p className="mt-1 text-sm text-gray-500">
                © {new Date().getFullYear()} HobbyHub. All rights reserved.
              </p>
    </div>
   
 
</div>

<div className="text-center lg:text-start mb-8 lg:mb-0">
<h3 className="text-lg font-semibold text-white mb-3">Legal</h3>
 <ul className="space-y-2">
    <li>
      <Link to="/terms" className="hover:underline">Terms & Conditions</Link>
    </li>
    <li>
      <Link to="/privacy" className="hover:underline">Privacy Policy</Link>
    </li>
           </ul>
</div>

<div className="text-center lg:text-start">
  <h3 className="text-lg font-semibold text-white mb-3">Connect With Us</h3>
  <div className="flex gap-2 items-center space-x-4 text-xl justify-center lg:justify-start">
             <a href="https://www.facebook.com/share/1Aev5wQFd5/" target="_blank" rel="noreferrer">
               <FaFacebookF className="hover:text-blue-500" />
             </a>
             <a href="https://x.com/tasniachy22?t=o4v9fknuoed1w3zHnF6Z0A&s=09" target="_blank" rel="noreferrer">
               <FaTwitter className="hover:text-sky-400" />
             </a>
             <a href="https://linkedin.com" target="_blank" rel="noreferrer">
               <FaLinkedinIn className="hover:text-blue-400" />
             </a>
           </div>

</div>
</div>


      </div>
       
     </footer>
   );
 };
 
 export default Footer;
 