// import React, { useState } from 'react';
// import { motion, useInView, AnimatePresence } from 'framer-motion';
// import { useRef } from 'react';
// import { 
//   Building2, 
//   Calculator, 
//   FileCheck, 
//   Shield, 
//   TrendingUp,
//   ArrowUpRight,
//   X,
//   CheckCircle
// } from 'lucide-react';

// const services = [
//   {
//     icon: Building2,
//     title: "Business Setup in UAE",
//     description: "Complete company formation services including mainland, free zone, and offshore setups with all licensing requirements.",
//     features: ["Trade License", "Visa Processing", "Office Setup"],
//     image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200&q=80",
//     detailedInfo: {
//       overview: "Navigate the UAE business landscape with confidence. We provide comprehensive company formation services tailored to your business needs, whether you're setting up in the mainland, free zones, or offshore. Our experts handle everything from initial consultation to final licensing.",
//       benefits: [
//         "Fast-track company registration (7-14 days)",
//         "100% foreign ownership options available",
//         "Expert guidance on optimal business structure",
//         "Complete visa processing and PRO services",
//         "Office space solutions and setup assistance",
//         "Bank account opening support",
//         "Initial licensing and approvals",
//         "Trade name registration and reservation"
//       ],
//       pricing: "Starting from AED 8,999 (varies by jurisdiction and business type)"
//     }
//   },
//   {
//     icon: Calculator,
//     title: "Accounting & Bookkeeping",
//     description: "Comprehensive financial management with accurate record-keeping and real-time reporting for informed decisions.",
//     features: ["Monthly Reports", "Payroll", "Invoicing"],
//     image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=1200&q=80",
//     detailedInfo: {
//       overview: "Keep your finances in perfect order with our professional accounting and bookkeeping services. We ensure accurate record-keeping, timely reporting, and full compliance with UAE accounting standards, so you can focus on growing your business.",
//       benefits: [
//         "Daily transaction recording and categorization",
//         "Monthly financial statements and reports",
//         "Accounts payable and receivable management",
//         "Bank reconciliation and cash flow tracking",
//         "Payroll processing and WPS compliance",
//         "Invoice generation and management",
//         "Real-time financial insights and dashboards",
//         "Year-end financial statements preparation"
//       ],
//       pricing: "Starting from AED 1,500/month"
//     }
//   },
//   {
//     icon: FileCheck,
//     title: "VAT Registration & Filing",
//     description: "Expert VAT compliance services ensuring timely registration, accurate filing, and full regulatory adherence.",
//     features: ["Registration", "Returns Filing", "Audit Support"],
//     image: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=1200&q=80",
//     detailedInfo: {
//       overview: "Stay VAT compliant with our expert services. From registration to filing and audit support, we ensure your business meets all UAE VAT requirements without the hassle. Our team handles the complexities while you focus on your business.",
//       benefits: [
//         "VAT registration with FTA",
//         "Quarterly and monthly VAT return filing",
//         "VAT refund claim assistance",
//         "Voluntary VAT registration guidance",
//         "VAT audit support and representation",
//         "VAT compliance health checks",
//         "Input VAT optimization strategies",
//         "Penalty and fine mitigation support"
//       ],
//       pricing: "Registration: AED 2,500 | Filing: From AED 800/return"
//     }
//   },
//   {
//     icon: Shield,
//     title: "Corporate Compliance",
//     description: "Stay compliant with UAE regulations through our monitoring, annual reporting, and legal documentation services.",
//     features: ["Annual Returns", "ESR Filing", "AML Compliance"],
//     image: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=1200&q=80",
//     detailedInfo: {
//       overview: "Navigate the complex regulatory landscape with ease. We ensure your business remains compliant with all UAE corporate governance, ESR, AML, and other regulatory requirements through proactive monitoring and expert guidance.",
//       benefits: [
//         "Economic Substance Regulations (ESR) filing",
//         "Annual returns and renewals management",
//         "AML compliance and reporting",
//         "Ultimate Beneficial Owner (UBO) registration",
//         "Corporate governance advisory",
//         "License renewal reminders and processing",
//         "Regulatory change notifications",
//         "Compliance audits and assessments"
//       ],
//       pricing: "ESR Filing: From AED 3,500 | Annual compliance: From AED 2,000"
//     }
//   },
//   {
//     icon: TrendingUp,
//     title: "Financial Advisory",
//     description: "Strategic financial guidance to optimize operations, manage cash flow, and drive sustainable business growth.",
//     features: ["Cash Flow", "Budgeting", "Strategy"],
//     image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&q=80",
//     detailedInfo: {
//       overview: "Transform your financial strategy with expert advisory services. We provide strategic insights, financial planning, and growth strategies to help you make informed decisions and achieve sustainable business success in the UAE market.",
//       benefits: [
//         "Strategic business planning and budgeting",
//         "Cash flow forecasting and management",
//         "Financial modeling and scenario analysis",
//         "Investment and expansion advisory",
//         "Cost optimization strategies",
//         "Business valuation services",
//         "Merger and acquisition support",
//         "Financial KPI tracking and reporting"
//       ],
//       pricing: "Custom packages starting from AED 5,000/month"
//     }
//   }
// ];

// export default function Services() {
//   const ref = useRef(null);
//   const isInView = useInView(ref, { once: true, margin: "-100px" });
//   const [selectedService, setSelectedService] = useState(null);

//   return (
//     <section ref={ref} className="py-24 md:py-32 bg-gray-50 relative overflow-hidden">
//       {/* Service Modal */}
//       <AnimatePresence>
//         {selectedService && (
//           <>
//             {/* Backdrop */}
//             <motion.div
//               initial={{ opacity: 0 }}
//               animate={{ opacity: 1 }}
//               exit={{ opacity: 0 }}
//               onClick={() => setSelectedService(null)}
//               className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[9998]"
//               style={{ position: 'fixed' }}
//             />

//             {/* Modal */}
//             <motion.div
//               initial={{ opacity: 0, scale: 0.9, y: 20 }}
//               animate={{ opacity: 1, scale: 1, y: 0 }}
//               exit={{ opacity: 0, scale: 0.9, y: 20 }}
//               transition={{ type: "spring", duration: 0.5 }}
//               style={{ position: 'fixed', top: '50%', left: '50%', transform: 'translate(-50%, -50%)' }}
//               className="w-[95%] md:w-full md:max-w-5xl max-h-[90vh] bg-white rounded-3xl z-[9999] overflow-hidden shadow-2xl"
//             >
//               {/* Modal Content */}
//               <div className="overflow-y-auto max-h-[90vh]">
//                 {/* Hero Image */}
//                 <div className="relative h-80 overflow-hidden">
//                   <img 
//                     src={selectedService.image} 
//                     alt={selectedService.title}
//                     className="w-full h-full object-cover"
//                   />
//                   <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
                  
//                   {/* Close Button */}
//                   <button
//                     onClick={() => setSelectedService(null)}
//                     className="absolute top-6 right-6 w-12 h-12 rounded-full bg-white/20 hover:bg-white/30 backdrop-blur-sm flex items-center justify-center transition-colors"
//                   >
//                     <X className="w-6 h-6 text-white" />
//                   </button>

//                   {/* Title Overlay */}
//                   <div className="absolute bottom-0 left-0 right-0 p-8">
//                     <div className="flex items-center gap-4 mb-3">
//                       <div className="w-14 h-14 bg-[#0FB9B1] rounded-xl flex items-center justify-center">
//                         <selectedService.icon className="w-7 h-7 text-white" />
//                       </div>
//                       <h3 className="text-3xl md:text-4xl font-bold text-white">{selectedService.title}</h3>
//                     </div>
//                   </div>
//                 </div>

//                 {/* Content Section */}
//                 <div className="p-8 md:p-10">
//                   {/* Overview */}
//                   <div className="mb-8">
//                     <p className="text-gray-700 text-lg leading-relaxed">
//                       {selectedService.detailedInfo.overview}
//                     </p>
//                   </div>

//                   {/* Benefits Grid */}
//                   <div className="mb-8">
//                     <h4 className="text-2xl font-bold text-[#0B1C2D] mb-6">What's Included</h4>
//                     <div className="grid md:grid-cols-2 gap-4">
//                       {selectedService.detailedInfo.benefits.map((benefit, index) => (
//                         <motion.div
//                           key={index}
//                           initial={{ opacity: 0, x: -20 }}
//                           animate={{ opacity: 1, x: 0 }}
//                           transition={{ delay: index * 0.05 }}
//                           className="flex items-start gap-3 p-4 bg-gray-50 rounded-xl hover:bg-[#0FB9B1]/5 transition-colors"
//                         >
//                           <CheckCircle className="w-5 h-5 text-[#0FB9B1] flex-shrink-0 mt-0.5" />
//                           <span className="text-gray-700">{benefit}</span>
//                         </motion.div>
//                       ))}
//                     </div>
//                   </div>

//                   {/* Pricing */}
//                   <div className="bg-gradient-to-br from-[#0B1C2D] to-[#0B1C2D]/90 rounded-2xl p-8 mb-8">
//                     <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
//                       <div>
//                         <p className="text-[#0FB9B1] text-sm font-semibold mb-2">Pricing</p>
//                         <p className="text-white text-xl md:text-2xl font-bold">{selectedService.detailedInfo.pricing}</p>
//                       </div>
//                       <button
//                         onClick={() => {
//                           setSelectedService(null);
//                           window.open('https://wa.me/971525283863', '_blank');
//                         }}
//                         className="bg-[#0FB9B1] hover:bg-[#0FB9B1]/90 text-white font-semibold px-8 py-4 rounded-full transition-all duration-300 hover:shadow-[0_0_30px_rgba(15,185,177,0.4)] whitespace-nowrap"
//                       >
//                         Get Started
//                       </button>
//                     </div>
//                   </div>

//                   {/* CTA */}
//                   <div className="text-center">
//                     <p className="text-gray-500 mb-4">Have questions about this service?</p>
//                     <button
//                       onClick={() => {
//                         setSelectedService(null);
//                         window.open('https://wa.me/971525283863', '_blank');
//                       }}
//                       className="text-[#0FB9B1] hover:text-[#0FB9B1]/80 font-semibold transition-colors"
//                     >
//                       Contact our experts →
//                     </button>
//                   </div>
//                 </div>
//               </div>
//             </motion.div>
//           </>
//         )}
//       </AnimatePresence>
//       {/* Background Elements */}
//       <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-white to-transparent" />
//       <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-white to-transparent" />
      
//       <div className="max-w-7xl mx-auto px-6 lg:px-8 relative">
//         {/* Header */}
//         <motion.div
//           initial={{ opacity: 0, y: 30 }}
//           animate={isInView ? { opacity: 1, y: 0 } : {}}
//           transition={{ duration: 0.8 }}
//           className="text-center mb-16"
//         >
//           <span className="text-[#0FB9B1] font-semibold tracking-widest uppercase text-sm">Our Services</span>
//           <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#0B1C2D] mt-4">
//             Comprehensive Business
//             <span className="text-[#0FB9B1]"> Solutions</span>
//           </h2>
//           <p className="text-gray-600 text-lg mt-4 max-w-2xl mx-auto">
//             End-to-end services designed to support every stage of your UAE business journey
//           </p>
//         </motion.div>

//         {/* Services Grid */}
//         <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
//           {services.map((service, index) => (
//             <motion.div
//               key={service.title}
//               initial={{ opacity: 0, y: 30 }}
//               animate={isInView ? { opacity: 1, y: 0 } : {}}
//               transition={{ duration: 0.6, delay: index * 0.1 }}
//               className="group relative"
//             >
//               <div 
//                 onClick={() => setSelectedService(service)}
//                 className="relative bg-white rounded-2xl p-8 h-full border border-gray-100 transition-all duration-500 hover:shadow-2xl hover:shadow-[#0FB9B1]/10 hover:-translate-y-2 overflow-hidden cursor-pointer"
//               >
//                 {/* Hover Gradient */}
//                 <div className="absolute inset-0 bg-gradient-to-br from-[#0FB9B1]/5 to-[#C9A24D]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
//                 {/* Icon */}
//                 <div className="relative w-14 h-14 bg-[#0B1C2D] rounded-xl flex items-center justify-center mb-6 group-hover:bg-[#0FB9B1] transition-colors duration-300">
//                   <service.icon className="w-7 h-7 text-[#0FB9B1] group-hover:text-white transition-colors duration-300" />
//                 </div>

//                 {/* Content */}
//                 <h3 className="text-xl font-bold text-[#0B1C2D] mb-3 relative">
//                   {service.title}
//                 </h3>
//                 <p className="text-gray-600 leading-relaxed mb-6 relative">
//                   {service.description}
//                 </p>

//                 {/* Features */}
//                 <div className="flex flex-wrap gap-2 mb-6 relative">
//                   {service.features.map((feature) => (
//                     <span 
//                       key={feature}
//                       className="text-xs font-medium px-3 py-1 bg-gray-100 text-gray-600 rounded-full group-hover:bg-[#0FB9B1]/10 group-hover:text-[#0FB9B1] transition-colors duration-300"
//                     >
//                       {feature}
//                     </span>
//                   ))}
//                 </div>

//                 {/* Link */}
//                 <div className="flex items-center text-[#0FB9B1] font-semibold relative">
//                   <span className="group-hover:mr-2 transition-all duration-300">Learn More</span>
//                   <ArrowUpRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-all duration-300" />
//                 </div>

//                 {/* Corner Decoration */}
//                 <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-[#0FB9B1]/10 to-transparent rounded-bl-[100px] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
//               </div>
//             </motion.div>
//           ))}

//           {/* CTA Card */}
//           <motion.div
//             initial={{ opacity: 0, y: 30 }}
//             animate={isInView ? { opacity: 1, y: 0 } : {}}
//             transition={{ duration: 0.6, delay: 0.5 }}
//             className="group relative md:col-span-2 lg:col-span-1"
//           >
//             <div className="relative bg-gradient-to-br from-[#0B1C2D] to-[#0B1C2D]/90 rounded-2xl p-8 h-full flex flex-col justify-center items-center text-center overflow-hidden">
//               {/* Background Pattern */}
//               <div className="absolute inset-0 opacity-10">
//                 <div className="absolute top-0 right-0 w-40 h-40 border border-white rounded-full" />
//                 <div className="absolute bottom-0 left-0 w-32 h-32 border border-white rounded-full" />
//               </div>

//               <div className="relative">
//                 <h3 className="text-2xl font-bold text-white mb-4">
//                   Need a Custom Solution?
//                 </h3>
//                 <p className="text-gray-400 mb-6">
//                   Our experts will craft a tailored package for your unique business needs.
//                 </p>
//                 <button 
//                   onClick={() => window.open('https://wa.me/971525283863', '_blank')}
//                   className="bg-[#0FB9B1] hover:bg-[#0FB9B1]/90 text-white font-semibold px-8 py-4 rounded-full transition-all duration-300 hover:shadow-[0_0_30px_rgba(15,185,177,0.4)]"
//                 >
//                   Schedule a Call
//                 </button>
//               </div>
//             </div>
//           </motion.div>
//         </div>
//       </div>
//     </section>
//   );
// }

import React, { useState } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { useRef } from 'react';
import { 
  Building2, 
  Calculator, 
  FileCheck, 
  Shield, 
  TrendingUp,
  ArrowUpRight,
  X,
  CheckCircle
} from 'lucide-react';

const services = [
  {
    icon: Building2,
    title: "Business Setup in UAE",
    description: "Complete company formation services including mainland, free zone, and offshore setups with all licensing requirements.",
    features: ["Trade License", "Visa Processing", "Office Setup"],
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200&q=80",
    detailedInfo: {
      overview: "Navigate the UAE business landscape with confidence. We provide comprehensive company formation services tailored to your business needs, whether you're setting up in the mainland, free zones, or offshore. Our experts handle everything from initial consultation to final licensing.",
      benefits: [
        "Fast-track company registration (7-14 days)",
        "100% foreign ownership options available",
        "Expert guidance on optimal business structure",
        "Complete visa processing and PRO services",
        "Office space solutions and setup assistance",
        "Bank account opening support",
        "Initial licensing and approvals",
        "Trade name registration and reservation"
      ],
      pricing: "Starting from AED 8,999 (varies by jurisdiction and business type)"
    }
  },
  {
    icon: Calculator,
    title: "Accounting & Bookkeeping",
    description: "Comprehensive financial management with accurate record-keeping and real-time reporting for informed decisions.",
    features: ["Monthly Reports", "Payroll", "Invoicing"],
    image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=1200&q=80",
    detailedInfo: {
      overview: "Keep your finances in perfect order with our professional accounting and bookkeeping services. We ensure accurate record-keeping, timely reporting, and full compliance with UAE accounting standards, so you can focus on growing your business.",
      benefits: [
        "Daily transaction recording and categorization",
        "Monthly financial statements and reports",
        "Accounts payable and receivable management",
        "Bank reconciliation and cash flow tracking",
        "Payroll processing and WPS compliance",
        "Invoice generation and management",
        "Real-time financial insights and dashboards",
        "Year-end financial statements preparation"
      ],
      pricing: "Starting from AED 1,500/month"
    }
  },
  {
    icon: FileCheck,
    title: "VAT Registration & Filing",
    description: "Expert VAT compliance services ensuring timely registration, accurate filing, and full regulatory adherence.",
    features: ["Registration", "Returns Filing", "Audit Support"],
    image: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=1200&q=80",
    detailedInfo: {
      overview: "Stay VAT compliant with our expert services. From registration to filing and audit support, we ensure your business meets all UAE VAT requirements without the hassle. Our team handles the complexities while you focus on your business.",
      benefits: [
        "VAT registration with FTA",
        "Quarterly and monthly VAT return filing",
        "VAT refund claim assistance",
        "Voluntary VAT registration guidance",
        "VAT audit support and representation",
        "VAT compliance health checks",
        "Input VAT optimization strategies",
        "Penalty and fine mitigation support"
      ],
      pricing: "Registration: AED 2,500 | Filing: From AED 800/return"
    }
  },
  {
    icon: Shield,
    title: "Corporate Compliance",
    description: "Stay compliant with UAE regulations through our monitoring, annual reporting, and legal documentation services.",
    features: ["Annual Returns", "ESR Filing", "AML Compliance"],
    image: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=1200&q=80",
    detailedInfo: {
      overview: "Navigate the complex regulatory landscape with ease. We ensure your business remains compliant with all UAE corporate governance, ESR, AML, and other regulatory requirements through proactive monitoring and expert guidance.",
      benefits: [
        "Economic Substance Regulations (ESR) filing",
        "Annual returns and renewals management",
        "AML compliance and reporting",
        "Ultimate Beneficial Owner (UBO) registration",
        "Corporate governance advisory",
        "License renewal reminders and processing",
        "Regulatory change notifications",
        "Compliance audits and assessments"
      ],
      pricing: "ESR Filing: From AED 3,500 | Annual compliance: From AED 2,000"
    }
  },
  {
    icon: TrendingUp,
    title: "Financial Advisory",
    description: "Strategic financial guidance to optimize operations, manage cash flow, and drive sustainable business growth.",
    features: ["Cash Flow", "Budgeting", "Strategy"],
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&q=80",
    detailedInfo: {
      overview: "Transform your financial strategy with expert advisory services. We provide strategic insights, financial planning, and growth strategies to help you make informed decisions and achieve sustainable business success in the UAE market.",
      benefits: [
        "Strategic business planning and budgeting",
        "Cash flow forecasting and management",
        "Financial modeling and scenario analysis",
        "Investment and expansion advisory",
        "Cost optimization strategies",
        "Business valuation services",
        "Merger and acquisition support",
        "Financial KPI tracking and reporting"
      ],
      pricing: "Custom packages starting from AED 5,000/month"
    }
  }
];

export default function Services() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [selectedService, setSelectedService] = useState(null);

  return (
    <section id="services" ref={ref} className="py-24 md:py-32 bg-gray-50 relative overflow-hidden">
      {/* Service Modal */}
      <AnimatePresence>
        {selectedService && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedService(null)}
              className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[9998]"
            />

            {/* Modal - Updated for Centered Positioning */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, x: "-50%", y: "-45%" }}
              animate={{ opacity: 1, scale: 1, x: "-50%", y: "-50%" }}
              exit={{ opacity: 0, scale: 0.9, x: "-50%", y: "-45%" }}
              transition={{ type: "spring", duration: 0.5, bounce: 0.3 }}
              style={{ position: 'fixed', top: '50%', left: '50%' }}
              className="w-[95%] md:w-full md:max-w-5xl max-h-[90vh] bg-white rounded-3xl z-[9999] overflow-hidden shadow-2xl"
            >
              <div className="overflow-y-auto max-h-[90vh]">
                {/* Hero Image */}
                <div className="relative h-80 overflow-hidden">
                  <img 
                    src={selectedService.image} 
                    alt={selectedService.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
                  
                  {/* Close Button */}
                  <button
                    onClick={() => setSelectedService(null)}
                    className="absolute top-6 right-6 w-12 h-12 rounded-full bg-white/20 hover:bg-white/30 backdrop-blur-sm flex items-center justify-center transition-colors"
                  >
                    <X className="w-6 h-6 text-white" />
                  </button>

                  {/* Title Overlay */}
                  <div className="absolute bottom-0 left-0 right-0 p-8">
                    <div className="flex items-center gap-4 mb-3">
                      <div className="w-14 h-14 bg-[#0FB9B1] rounded-xl flex items-center justify-center">
                        <selectedService.icon className="w-7 h-7 text-white" />
                      </div>
                      <h3 className="text-3xl md:text-4xl font-bold text-white">{selectedService.title}</h3>
                    </div>
                  </div>
                </div>

                {/* Content Section */}
                <div className="p-8 md:p-10">
                  <div className="mb-8">
                    <p className="text-gray-700 text-lg leading-relaxed">
                      {selectedService.detailedInfo.overview}
                    </p>
                  </div>

                  <div className="mb-8">
                    <h4 className="text-2xl font-bold text-[#0B1C2D] mb-6">What's Included</h4>
                    <div className="grid md:grid-cols-2 gap-4">
                      {selectedService.detailedInfo.benefits.map((benefit, index) => (
                        <motion.div
                          key={index}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: index * 0.05 }}
                          className="flex items-start gap-3 p-4 bg-gray-50 rounded-xl hover:bg-[#0FB9B1]/5 transition-colors"
                        >
                          <CheckCircle className="w-5 h-5 text-[#0FB9B1] flex-shrink-0 mt-0.5" />
                          <span className="text-gray-700">{benefit}</span>
                        </motion.div>
                      ))}
                    </div>
                  </div>

                  {/* Pricing Box */}
                  <div className="bg-gradient-to-br from-[#0B1C2D] to-[#0B1C2D]/90 rounded-2xl p-8 mb-8">
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
                      <div>
                        <p className="text-[#0FB9B1] text-sm font-semibold mb-2">Pricing</p>
                        <p className="text-white text-xl md:text-2xl font-bold">{selectedService.detailedInfo.pricing}</p>
                      </div>
                      <button
                        onClick={() => {
                          setSelectedService(null);
                          window.open('https://wa.me/971525283863', '_blank');
                        }}
                        className="bg-[#0FB9B1] hover:bg-[#0FB9B1]/90 text-white font-semibold px-8 py-4 rounded-full transition-all duration-300 hover:shadow-[0_0_30px_rgba(15,185,177,0.4)] whitespace-nowrap"
                      >
                        Get Started
                      </button>
                    </div>
                  </div>

                  <div className="text-center">
                    <p className="text-gray-500 mb-4">Have questions about this service?</p>
                    <button
                      onClick={() => {
                        setSelectedService(null);
                        window.open('https://wa.me/971525283863', '_blank');
                      }}
                      className="text-[#0FB9B1] hover:text-[#0FB9B1]/80 font-semibold transition-colors"
                    >
                      Contact our experts →
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="text-[#0FB9B1] font-semibold tracking-widest uppercase text-sm">Our Services</span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#0B1C2D] mt-4">
            Comprehensive Business
            <span className="text-[#0FB9B1]"> Solutions</span>
          </h2>
          <p className="text-gray-600 text-lg mt-4 max-w-2xl mx-auto">
            End-to-end services designed to support every stage of your UAE business journey.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group relative"
            >
              <div 
                onClick={() => setSelectedService(service)}
                className="relative bg-white rounded-2xl p-8 h-full border border-gray-100 transition-all duration-500 hover:shadow-2xl hover:shadow-[#0FB9B1]/10 hover:-translate-y-2 overflow-hidden cursor-pointer"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-[#0FB9B1]/5 to-[#C9A24D]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                <div className="relative w-14 h-14 bg-[#0B1C2D] rounded-xl flex items-center justify-center mb-6 group-hover:bg-[#0FB9B1] transition-colors duration-300">
                  <service.icon className="w-7 h-7 text-[#0FB9B1] group-hover:text-white transition-colors duration-300" />
                </div>

                <h3 className="text-xl font-bold text-[#0B1C2D] mb-3 relative">
                  {service.title}
                </h3>
                <p className="text-gray-600 leading-relaxed mb-6 relative">
                  {service.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-6 relative">
                  {service.features.map((feature) => (
                    <span 
                      key={feature}
                      className="text-xs font-medium px-3 py-1 bg-gray-100 text-gray-600 rounded-full group-hover:bg-[#0FB9B1]/10 group-hover:text-[#0FB9B1] transition-colors duration-300"
                    >
                      {feature}
                    </span>
                  ))}
                </div>

                <div className="flex items-center text-[#0FB9B1] font-semibold relative">
                  <span className="group-hover:mr-2 transition-all duration-300">Learn More</span>
                  <ArrowUpRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-all duration-300" />
                </div>
              </div>
            </motion.div>
          ))}

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="group relative md:col-span-2 lg:col-span-1"
          >
            <div className="relative bg-gradient-to-br from-[#0B1C2D] to-[#0B1C2D]/90 rounded-2xl p-8 h-full flex flex-col justify-center items-center text-center overflow-hidden">
              <div className="relative">
                <h3 className="text-2xl font-bold text-white mb-4">
                  Need a Custom Solution?
                </h3>
                <p className="text-gray-400 mb-6">
                  Our experts will craft a tailored package for your unique business needs.
                </p>
                <button 
                  onClick={() => window.open('https://wa.me/971525283863', '_blank')}
                  className="bg-[#0FB9B1] hover:bg-[#0FB9B1]/90 text-white font-semibold px-8 py-4 rounded-full transition-all duration-300 hover:shadow-[0_0_30px_rgba(15,185,177,0.4)]"
                >
                  Schedule a Call
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}