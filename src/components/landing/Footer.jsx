// import React from 'react';
// import { motion } from 'framer-motion';
// import { 
//   Facebook, 
//   Twitter, 
//   Linkedin, 
//   Instagram,
//   ArrowUpRight,
//   MapPin,
//   Phone,
//   Mail
// } from 'lucide-react';

// const footerLinks = {
//   services: [
//     "Business Setup",
//     "Accounting & Bookkeeping",
//     "VAT Services",
//     "Corporate Compliance",
//     "Financial Advisory"
//   ],
//   company: [
//     "About Us",
//     "Contact"
//   ],
//   resources: [
//     "UAE Business Guide",
//     "Free Zone Comparison",
//     "VAT Calculator",
//     "Compliance Checklist",
//     "FAQ"
//   ],
//   legal: [
//     "Privacy Policy",
//     "Terms of Service",
//     "Cookie Policy"
//   ]
// };

// // Updated socialLinks with your Instagram URL and a placeholder for Facebook
// const socialLinks = [
//   { icon: Facebook, href: "https://www.facebook.com/yourprofile" }, 
//   { icon: Instagram, href: "https://www.instagram.com/bizsetuae?igsh=ODNqcmJwYnVyZmg3" }
// ];

// export default function Footer() {
//   return (
//     <footer className="bg-[#0B1C2D] relative overflow-hidden">
//       {/* Top Border Gradient */}
//       <div className="h-1 bg-gradient-to-r from-[#0FB9B1] via-[#C9A24D] to-[#0FB9B1]" />

//       <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16 md:py-20">
//         {/* Main Footer Content */}
//         <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 lg:gap-12">
//           {/* Brand Column */}
//           <div className="col-span-2 lg:col-span-2">
//             <div className="mb-6">
//               <img 
//                 src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/6943ed92dc38855e38ae86cf/5f494e545_WhatsAppImage2025-12-18at175819_a4f9fff5.jpg"
//                 alt="BizSole Accounting & Bookkeeping"
//                 className="h-16 w-auto"
//               />
//             </div>
//             <p className="text-gray-400 leading-relaxed mb-6 max-w-sm">
//               Your trusted partner for business setup and accounting solutions in the UAE. 
//               Empowering entrepreneurs since 2009.
//             </p>

//             {/* Contact Info */}
//             <div className="space-y-3">
//               <div className="flex items-start gap-3 text-gray-400 hover:text-[#0FB9B1] transition-colors cursor-pointer">
//                 <MapPin className="w-4 h-4 flex-shrink-0 mt-1" />
//                 <span className="text-sm">Office# 11, 6th Floor, Al Abbas Building 2, Bank Street, Burdubai, Dubai - United Arab Emirates</span>
//               </div>
//               <div className="flex items-center gap-3 text-gray-400 hover:text-[#0FB9B1] transition-colors cursor-pointer">
//                 <Phone className="w-4 h-4" />
//                 <span className="text-sm">+971 52 528 3863</span>
//               </div>
//               <div className="flex items-center gap-3 text-gray-400 hover:text-[#0FB9B1] transition-colors cursor-pointer">
//                 <Mail className="w-4 h-4" />
//                 <span className="text-sm">info@bizsolconsultancy.com</span>
//               </div>
//             </div>

//             {/* Social Links - Updated to be clickable and use target="_blank" */}
//             <div className="flex gap-3 mt-6">
//               {socialLinks.map((social, i) => (
//                 <motion.a
//                   key={i}
//                   href={social.href}
//                   target="_blank" // Opens in a new tab
//                   rel="noopener noreferrer" // Security best practice
//                   whileHover={{ scale: 1.1 }}
//                   className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-gray-400 hover:bg-[#0FB9B1] hover:border-[#0FB9B1] hover:text-white transition-all duration-300"
//                 >
//                   <social.icon className="w-4 h-4" />
//                 </motion.a>
//               ))}
//             </div>
//           </div>

//           {/* Services Column */}
//           <div>
//             <h4 className="text-white font-semibold mb-4">Services</h4>
//             <ul className="space-y-3">
//               {footerLinks.services.map((link) => (
//                 <li key={link}>
//                   <a href="#" className="text-gray-400 hover:text-[#0FB9B1] transition-colors text-sm flex items-center group">
//                     {link}
//                     <ArrowUpRight className="w-3 h-3 ml-1 opacity-0 group-hover:opacity-100 transition-opacity" />
//                   </a>
//                 </li>
//               ))}
//             </ul>
//           </div>

//           {/* Company Column */}
//           <div>
//             <h4 className="text-white font-semibold mb-4">Company</h4>
//             <ul className="space-y-3">
//               {footerLinks.company.map((link) => (
//                 <li key={link}>
//                   <a href="#" className="text-gray-400 hover:text-[#0FB9B1] transition-colors text-sm flex items-center group">
//                     {link}
//                     <ArrowUpRight className="w-3 h-3 ml-1 opacity-0 group-hover:opacity-100 transition-opacity" />
//                   </a>
//                 </li>
//               ))}
//             </ul>
//           </div>

//           {/* Resources Column */}
//           <div>
//             <h4 className="text-white font-semibold mb-4">Resources</h4>
//             <ul className="space-y-3">
//               {footerLinks.resources.map((link) => (
//                 <li key={link}>
//                   <a href="#" className="text-gray-400 hover:text-[#0FB9B1] transition-colors text-sm flex items-center group">
//                     {link}
//                     <ArrowUpRight className="w-3 h-3 ml-1 opacity-0 group-hover:opacity-100 transition-opacity" />
//                   </a>
//                 </li>
//               ))}
//             </ul>
//           </div>
//         </div>

//         {/* Bottom Bar */}
//         <div className="mt-16 pt-8 border-t border-white/10">
//           <div className="flex flex-col md:flex-row justify-between items-center gap-4">
//             <p className="text-gray-500 text-sm">
//               © 2025 BizSole Accounting & Bookkeeping. All rights reserved.
//             </p>
//             <div className="flex flex-wrap gap-6">
//               {footerLinks.legal.map((link) => (
//                 <a 
//                   key={link} 
//                   href="#" 
//                   className="text-gray-500 hover:text-[#0FB9B1] text-sm transition-colors"
//                 >
//                   {link}
//                 </a>
//               ))}
//             </div>
//             <div className="flex items-center gap-2 text-gray-500 text-sm">
//               <span>Made with</span>
//               <span className="text-red-500">♥</span>
//               <span>in UAE</span>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Background Elements */}
//       <div className="absolute bottom-0 left-0 w-64 h-64 bg-[#0FB9B1]/5 rounded-full blur-3xl" />
//       <div className="absolute top-0 right-0 w-48 h-48 bg-[#C9A24D]/5 rounded-full blur-3xl" />
//     </footer>
//   );
// }


import React from 'react';
import { motion } from 'framer-motion';
import { 
  Facebook, 
  Twitter, 
  Linkedin, 
  Instagram,
  ArrowUpRight,
  MapPin,
  Phone,
  Mail
} from 'lucide-react';

const footerLinks = {
  services: [
    "Business Setup",
    "Accounting & Bookkeeping",
    "VAT Services",
    "Corporate Compliance",
    "Financial Advisory"
  ],
  company: [
    "About Us",
    "Contact"
  ],
  resources: [
    "UAE Business Guide",
    "Free Zone Comparison",
    "VAT Calculator",
    "Compliance Checklist",
    "FAQ"
  ],
  legal: [
    "Privacy Policy",
    "Terms of Service",
    "Cookie Policy"
  ]
};

const socialLinks = [
  { icon: Facebook, href: "#" }, 
  { icon: Instagram, href: "https://www.instagram.com/bizsetuae?igsh=ODNqcmJwYnVyZmg3" }
];

export default function Footer() {
  return (
    <footer className="bg-[#0B1C2D] relative overflow-hidden">
      {/* Top Border Gradient */}
      <div className="h-1 bg-gradient-to-r from-[#0FB9B1] via-[#C9A24D] to-[#0FB9B1]" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16 md:py-20 relative z-10"> 
        {/* Added relative z-10 above to ensure the content is always above background shapes */}
        
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 lg:gap-12">
          {/* Brand Column */}
          <div className="col-span-2 lg:col-span-2">
            <div className="mb-6">
              <img 
                src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/6943ed92dc38855e38ae86cf/5f494e545_WhatsAppImage2025-12-18at175819_a4f9fff5.jpg"
                alt="BizSole Accounting & Bookkeeping"
                className="h-16 w-auto"
              />
            </div>
            <p className="text-gray-400 leading-relaxed mb-6 max-w-sm">
              Your trusted partner for business setup and accounting solutions in the UAE. 
              Empowering entrepreneurs since 2009.
            </p>

            {/* Contact Info */}
            <div className="space-y-3">
              <div className="flex items-start gap-3 text-gray-400 hover:text-[#0FB9B1] transition-colors cursor-pointer">
                <MapPin className="w-4 h-4 flex-shrink-0 mt-1" />
                <span className="text-sm">Office# 11, 6th Floor, Al Abbas Building 2, Bank Street, Burdubai, Dubai - UAE</span>
              </div>
              <div className="flex items-center gap-3 text-gray-400 hover:text-[#0FB9B1] transition-colors cursor-pointer">
                <Phone className="w-4 h-4" />
                <span className="text-sm">+971 52 528 3863</span>
              </div>
              <div className="flex items-center gap-3 text-gray-400 hover:text-[#0FB9B1] transition-colors cursor-pointer">
                <Mail className="w-4 h-4" />
                <span className="text-sm">info@bizsolconsultancy.com</span>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex gap-3 mt-6">
              {socialLinks.map((social, i) => (
                <motion.a
                  key={i}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.1 }}
                  className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-gray-400 hover:bg-[#0FB9B1] hover:border-[#0FB9B1] hover:text-white transition-all duration-300 relative z-20"
                >
                  <social.icon className="w-4 h-4" />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Other columns (Services, Company, Resources) remain the same */}
          <div>
            <h4 className="text-white font-semibold mb-4">Services</h4>
            <ul className="space-y-3">
              {footerLinks.services.map((link) => (
                <li key={link}>
                  <a href="#" className="text-gray-400 hover:text-[#0FB9B1] transition-colors text-sm flex items-center group">
                    {link}
                    <ArrowUpRight className="w-3 h-3 ml-1 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4">Company</h4>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link}>
                  <a href="#" className="text-gray-400 hover:text-[#0FB9B1] transition-colors text-sm flex items-center group">
                    {link}
                    <ArrowUpRight className="w-3 h-3 ml-1 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4">Resources</h4>
            <ul className="space-y-3">
              {footerLinks.resources.map((link) => (
                <li key={link}>
                  <a href="#" className="text-gray-400 hover:text-[#0FB9B1] transition-colors text-sm flex items-center group">
                    {link}
                    <ArrowUpRight className="w-3 h-3 ml-1 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 pt-8 border-t border-white/10 relative z-10">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-500 text-sm">© 2025 BizSole Accounting & Bookkeeping. All rights reserved.</p>
            <div className="flex flex-wrap gap-6">
              {footerLinks.legal.map((link) => (
                <a key={link} href="#" className="text-gray-500 hover:text-[#0FB9B1] text-sm transition-colors">{link}</a>
              ))}
            </div>
            <div className="flex items-center gap-2 text-gray-500 text-sm">
              <span>Made with</span>
              <span className="text-red-500">♥</span>
              <span>in UAE</span>
            </div>
          </div>
        </div>
      </div>

      {/* Background Elements - Added pointer-events-none to prevent them from blocking clicks */}
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-[#0FB9B1]/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-0 right-0 w-48 h-48 bg-[#C9A24D]/5 rounded-full blur-3xl pointer-events-none" />
    </footer>
  );
}