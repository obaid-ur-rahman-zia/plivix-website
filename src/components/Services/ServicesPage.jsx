


// 'use client'
// import React, { useState, useEffect, useMemo, useRef } from 'react';
// import { Search, Filter, Grid, List, ArrowRight, Star, Zap, Users, Award, X, Eye, Heart, Sparkles, Play } from 'lucide-react';
// import GetInTouch from '../GetInTouch';
// import { serviceData } from './data';

// // Brand Colors CSS Variables (you can add these to your global CSS)
// const brandColors = {
//   primary: '#3B82F6', // Blue-500
//   primaryWhite: '#F8FAFC', // Slate-50
//   darkBlue: '#1E40AF', // Blue-700
//   accent: '#8B5CF6', // Violet-500
//   success: '#10B981', // Emerald-500
//   warning: '#F59E0B', // Amber-500
//   danger: '#EF4444', // Red-500
// };



// // Intersection Observer Hook
// const useIntersectionObserver = (options = {}) => {
//   const [isIntersecting, setIsIntersecting] = useState(false);
//   const elementRef = useRef(null);

//   useEffect(() => {
//     const observer = new IntersectionObserver(([entry]) => {
//       setIsIntersecting(entry.isIntersecting);
//     }, { threshold: 0.1, ...options });

//     const currentElement = elementRef.current;
//     if (currentElement) {
//       observer.observe(currentElement);
//     }

//     return () => {
//       if (currentElement) {
//         observer.unobserve(currentElement);
//       }
//     };
//   }, []);

//   return [elementRef, isIntersecting];
// };



// const ServicesPage = () => {
//   const [searchTerm, setSearchTerm] = useState('');
//   const [selectedCategory, setSelectedCategory] = useState('All');
//   const [viewMode, setViewMode] = useState('grid');
//   const [sortBy, setSortBy] = useState('default');
//   const [heroRef, heroVisible] = useIntersectionObserver();
//   const [servicesRef, servicesVisible] = useIntersectionObserver();

//   // Get unique categories
//   const categories = useMemo(() => {
//     const cats = ['All', ...new Set(serviceData.map(service => service.category))];
//     return cats;
//   }, []);

//   // Filter and search services
//   const filteredServices = useMemo(() => {
//     let filtered = serviceData.filter(service => {
//       const matchesSearch = service.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
//                            service.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
//                            service.features.some(feature => feature.toLowerCase().includes(searchTerm.toLowerCase()));
      
//       const matchesCategory = selectedCategory === 'All' || service.category === selectedCategory;
      
//       return matchesSearch && matchesCategory;
//     });

//     // Sort services
//     if (sortBy === 'name') {
//       filtered.sort((a, b) => a.title.localeCompare(b.title));
//     } else if (sortBy === 'category') {
//       filtered.sort((a, b) => a.category.localeCompare(b.category));
//     }

//     return filtered;
//   }, [searchTerm, selectedCategory, sortBy]);

//   return (
//     <div className="min-h-screen">
//       {/* Hero Section */}
//       <GetInTouch
//         sectionName='Our Services'
//         sectionDescription='Discover our comprehensive range of digital solutions designed to elevate your business'
//       />

//       {/* Enhanced Search and Filter Section */}
//       <section className="py-6 sm:py-8 lg:py-12 shadow-sm relative overflow-hidden">
//         <div className="absolute inset-0 bg-gradient-to-r from-slate-50/30 to-blue-50/30"></div>
        
//         <div className="relative z-0 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//           {/* Mobile-First Layout */}
//           <div className="space-y-4 lg:space-y-0 lg:flex lg:gap-6 lg:items-center lg:justify-between">
            
//             {/* Enhanced Search Bar */}
//             <div className="relative flex-1 max-w-full lg:max-w-2xl group">
//               <Search className="absolute left-3 sm:left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4 sm:w-5 sm:h-5 group-focus-within:text-blue-500 transition-colors" />
//               <input
//                 type="text"
//                 placeholder="Search services, features, or keywords..."
//                 value={searchTerm}
//                 onChange={(e) => setSearchTerm(e.target.value)}
//                 className="w-full pl-10 sm:pl-12 pr-10 sm:pr-4 py-3 sm:py-4 border border-gray-300 rounded-xl sm:rounded-2xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 text-sm sm:text-base lg:text-lg shadow-lg hover:shadow-xl focus:shadow-2xl bg-white/80 backdrop-blur-sm"
//               />
//               {searchTerm && (
//                 <button
//                   onClick={() => setSearchTerm('')}
//                   className="absolute right-3 sm:right-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 p-1 hover:bg-gray-100 rounded-full transition-all"
//                 >
//                   <X className="w-4 h-4 sm:w-5 sm:h-5" />
//                 </button>
//               )}
//             </div>

//             {/* Enhanced Controls - Responsive Layout */}
//             <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
              
//               {/* First Row: Category and Sort on Mobile */}
//               <div className="flex gap-3 sm:gap-4">
//                 {/* Category Filter */}
//                 <div className="relative flex-1 sm:flex-none">
//                   <select
//                     value={selectedCategory}
//                     onChange={(e) => setSelectedCategory(e.target.value)}
//                     className="w-full sm:w-auto px-3 sm:px-4 py-2.5 sm:py-3 border border-gray-300 rounded-lg sm:rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent appearance-none bg-white min-w-0 sm:min-w-40 shadow-lg hover:shadow-xl transition-shadow cursor-pointer text-sm sm:text-base"
//                   >
//                     {categories.map(category => (
//                       <option key={category} value={category}>{category}</option>
//                     ))}
//                   </select>
//                 </div>

//                 {/* Sort */}
//                 <div className="relative flex-1 sm:flex-none">
//                   <select
//                     value={sortBy}
//                     onChange={(e) => setSortBy(e.target.value)}
//                     className="w-full sm:w-auto px-3 sm:px-4 py-2.5 sm:py-3 border border-gray-300 rounded-lg sm:rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent appearance-none bg-white shadow-lg hover:shadow-xl transition-shadow cursor-pointer text-sm sm:text-base"
//                   >
//                     <option value="default">Default</option>
//                     <option value="name">Sort by Name</option>
//                     <option value="category">Sort by Category</option>
//                   </select>
//                 </div>
//               </div>

//               {/* Enhanced View Toggle */}
//               <div className="flex bg-gray-100 rounded-lg sm:rounded-xl p-1 shadow-lg self-start sm:self-auto">
//                 <button
//                   onClick={() => setViewMode('grid')}
//                   className={`p-2.5 sm:p-3 rounded-md sm:rounded-lg transition-all duration-300 ${viewMode === 'grid' ? 'bg-white shadow-md text-blue-600 scale-105' : 'text-gray-500 hover:text-gray-700'}`}
//                 >
//                   <Grid className="w-4 h-4 sm:w-5 sm:h-5" />
//                 </button>
//                 <button
//                   onClick={() => setViewMode('list')}
//                   className={`p-2.5 sm:p-3 rounded-md sm:rounded-lg transition-all duration-300 ${viewMode === 'list' ? 'bg-white shadow-md text-blue-600 scale-105' : 'text-gray-500 hover:text-gray-700'}`}
//                 >
//                   <List className="w-4 h-4 sm:w-5 sm:h-5" />
//                 </button>
//               </div>
//             </div>
//           </div>

//           {/* Enhanced Results Count */}
//           <div className="mt-4 sm:mt-6 text-sm sm:text-base text-gray-600 font-medium">
//             {filteredServices.length === serviceData.length 
//               ? `Showing all ${filteredServices.length} services`
//               : `Found ${filteredServices.length} of ${serviceData.length} services`
//             }
//           </div>
//         </div>
//       </section>

//       {/* Enhanced Services Grid/List */}
//       <section ref={servicesRef} className="py-8 sm:py-12 lg:py-16 relative overflow-hidden">
//         <div className="absolute inset-0 bg-gradient-to-b from-transparent via-blue-50/20 to-transparent"></div>
        
//         <div className="relative z-0 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//           {filteredServices.length > 0 ? (
//             <div className={viewMode === 'grid' 
//               ? "grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-6 lg:gap-8" 
//               : "space-y-4 sm:space-y-6"
//             }>
//               {filteredServices.map((service, index) => (
//                 <ServiceCard 
//                   key={service.id} 
//                   service={service} 
//                   viewMode={viewMode}
//                   index={index}
//                   isVisible={servicesVisible}
//                 />
//               ))}
//             </div>
//           ) : (
//             <div className="text-center py-12 sm:py-16">
//               <div className="w-20 h-20 sm:w-24 sm:h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4 shadow-xl">
//                 <Search className="w-10 h-10 sm:w-12 sm:h-12 text-gray-400" />
//               </div>
//               <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-2">No services found</h3>
//               <p className="text-sm sm:text-base text-gray-600 mb-6 px-4">
//                 Try adjusting your search terms or filters to find what you're looking for.
//               </p>
//               <button
//                 onClick={() => {
//                   setSearchTerm('');
//                   setSelectedCategory('All');
//                 }}
//                 className="px-6 sm:px-8 py-3 sm:py-4 bg-gradient-to-r from-blue-500 to-blue-700 text-white rounded-lg sm:rounded-xl hover:from-blue-600 hover:to-blue-800 transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-xl text-sm sm:text-base"
//               >
//                 Clear All Filters
//               </button>
//             </div>
//           )}
//         </div>
//       </section>
//     </div>
//   );
// };

// // Enhanced Service Card Component
// const ServiceCard = ({ service, viewMode, index, isVisible }) => {
//   const [isHovered, setIsHovered] = useState(false);
//   const [cardRef, cardVisible] = useIntersectionObserver();

//   const getAccentColors = (accent) => {
//     const colors = {
//       violet: { bg: 'bg-violet-500', text: 'text-black', border: 'border-violet-200', shadow: 'shadow-violet-500/25' },
//       blue: { bg: 'bg-blue-500', text: 'text-black', border: 'border-blue-200', shadow: 'shadow-blue-500/25' },
//       primary: { bg: 'bg-blue-500', text: 'text-black', border: 'border-blue-200', shadow: 'shadow-blue-500/25' },
//       green: { bg: 'bg-emerald-500', text: 'text-black', border: 'border-emerald-200', shadow: 'shadow-emerald-500/25' },
//       orange: { bg: 'bg-amber-500', text: 'text-amber-600black', border: 'border-amber-200', shadow: 'shadow-amber-500/25' }
//     };
//     return colors[accent] || colors.blue;
//   };

//   const accentColors = getAccentColors(service.accent);

//   if (viewMode === 'list') {
//     return (
//       <div 
//         ref={cardRef}
//         className="bg-white rounded-2xl sm:rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-500 overflow-hidden border border-gray-100 flex flex-col lg:flex-row group relative"
//         style={{
//           opacity: cardVisible ? 1 : 0,
//           transform: cardVisible ? 'translateX(0)' : 'translateX(-50px)',
//           transitionDelay: `${index * 100}ms`
//         }}
//         onMouseEnter={() => setIsHovered(true)}
//         onMouseLeave={() => setIsHovered(false)}
//       >
//         {/* Animated background gradient */}
//         <div className={`absolute inset-0 bg-gradient-to-r ${service.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500`}></div>
        
//         <div className="lg:w-1/3 h-48 sm:h-64 lg:h-auto relative overflow-hidden">
//           <img
//             src={service.imageSrc}
//             alt={service.title}
//             className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
//           />
          
//           {/* Overlay effects */}
//           <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          
//           <div className="absolute top-3 sm:top-4 left-3 sm:left-4">
//             <span className={`px-3 sm:px-4 py-1.5 sm:py-2 ${accentColors.bg} text-white text-xs font-bold rounded-full backdrop-blur-sm bg-opacity-90 transform group-hover:scale-110 transition-transform duration-300`}>
//               {service.category}
//             </span>
//           </div>

//           {/* Floating icons - Hidden on small screens */}
//           <div className="absolute top-3 sm:top-4 right-3 sm:right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 hidden sm:block">
//             <div className="flex flex-col gap-2">
//               <div className="p-1.5 sm:p-2 bg-white/20 backdrop-blur-sm rounded-full">
//                 <Eye className="w-3 h-3 sm:w-4 sm:h-4 text-white" />
//               </div>
//               <div className="p-1.5 sm:p-2 bg-white/20 backdrop-blur-sm rounded-full">
//                 <Heart className="w-3 h-3 sm:w-4 sm:h-4 text-white" />
//               </div>
//             </div>
//           </div>
//         </div>
        
//         <div className="flex-1 p-4 sm:p-6 lg:p-8 relative z-0">
//           <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start mb-4 sm:mb-6">
//             <h3 className="text-lg sm:text-xl lg:text-2xl font-bold text-gray-900 mb-2 sm:mb-3 group-hover:text-blue-600 transition-colors duration-300">
//               {service.title}
//             </h3>
//             <div className="text-left sm:text-right">
//               <div className={`text-lg sm:text-xl font-bold ${accentColors.text} transform group-hover:scale-110 transition-transform duration-300`}>
//                 {service.price}
//               </div>
//               <div className="text-xs sm:text-sm text-gray-500">{service.duration}</div>
//             </div>
//           </div>
          
//           <p className="text-sm sm:text-base text-gray-600 leading-relaxed mb-4 sm:mb-6 group-hover:text-gray-700 transition-colors duration-300">
//             {service.description}
//           </p>
          
//           <div className="flex flex-wrap gap-2 mb-6 sm:mb-8">
//             {service.features.map((feature, idx) => (
//               <span 
//                 key={idx} 
//                 className={`px-2 sm:px-3 lg:px-4 py-1 sm:py-1.5 lg:py-2 bg-blue-50 ${accentColors.text} text-xs sm:text-sm rounded-full transform hover:scale-105 transition-all duration-200 cursor-pointer hover:shadow-md`}
//                 style={{ animationDelay: `${idx * 50}ms` }}
//               >
//                 {feature}
//               </span>
//             ))}
//           </div>
          
//           <button className={`group/btn flex items-center gap-2 sm:gap-3 px-4 sm:px-6 lg:px-8 py-3 sm:py-4 bg-gradient-to-r ${service.color} text-white font-bold rounded-xl sm:rounded-2xl hover:shadow-xl ${accentColors.shadow} transition-all duration-300 transform hover:scale-105 hover:-translate-y-1 relative overflow-hidden text-sm sm:text-base`}>
//             <span className="relative z-0">Learn More</span>
//             <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 group-hover/btn:translate-x-1 transition-transform relative z-0" />
            
//             {/* Button shine effect */}
//             <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent transform -skew-x-12 -translate-x-full group-hover/btn:translate-x-full transition-transform duration-700"></div>
//           </button>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div 
//       ref={cardRef}
//       className="group bg-white rounded-2xl sm:rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-500 overflow-hidden border border-gray-100 hover:border-blue-200 transform hover:-translate-y-2 sm:hover:-translate-y-4 relative"
//       style={{
//         opacity: cardVisible ? 1 : 0,
//         transform: cardVisible ? 'translateY(0)' : 'translateY(50px)',
//         transitionDelay: `${index * 100}ms`
//       }}
//       onMouseEnter={() => setIsHovered(true)}
//       onMouseLeave={() => setIsHovered(false)}
//     >
//       {/* Animated background gradient */}
//       <div className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500`}></div>
      
//       {/* Glowing border effect - Only on larger screens */}
//       <div className={`absolute inset-0 rounded-2xl sm:rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-r ${service.color} blur-xl -z-0 transform scale-105 hidden sm:block`}></div>

//       <div className="relative h-48 sm:h-56 lg:h-72 overflow-hidden">
//         <img
//           src={service.imageSrc}
//           alt={service.title}
//           className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
//         />
        
//         {/* Multiple overlay effects */}
//         <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
//         <div className={`absolute inset-0 bg-gradient-to-t ${service.color} opacity-0 group-hover:opacity-20 transition-opacity duration-500`}></div>
        
//         <div className="absolute top-3 sm:top-4 left-3 sm:left-4">
//           <span className={`px-3 sm:px-4 py-1.5 sm:py-2 ${accentColors.bg} text-white text-xs font-bold rounded-full backdrop-blur-sm bg-opacity-90 transform group-hover:scale-110 transition-all duration-300 shadow-lg`}>
//             {service.category}
//           </span>
//         </div>
        
//         {/* Floating icons - Hidden on small screens */}
//         <div className="absolute top-3 sm:top-4 right-3 sm:right-4 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-x-4 group-hover:translate-x-0 hidden sm:block">
//           <div className="flex flex-col gap-2">
//             <div className="p-1.5 sm:p-2 bg-white/20 backdrop-blur-sm rounded-full hover:bg-white/30 transition-colors cursor-pointer">
//               <Eye className="w-3 h-3 sm:w-4 sm:h-4 text-white" />
//             </div>
//             <div className="p-1.5 sm:p-2 bg-white/20 backdrop-blur-sm rounded-full hover:bg-white/30 transition-colors cursor-pointer">
//               <Heart className="w-3 h-3 sm:w-4 sm:h-4 text-white" />
//             </div>
//           </div>
//         </div>

//         {/* Price overlay */}
//         <div className="absolute bottom-3 sm:bottom-4 right-3 sm:right-4 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-4 group-hover:translate-y-0">
//           <div className="text-right text-white backdrop-blur-sm bg-black/20 rounded-lg sm:rounded-xl p-2 sm:p-3">
//             <div className="text-sm sm:text-base lg:text-lg font-bold">{service.price}</div>
//             <div className="text-xs sm:text-sm opacity-90">{service.duration}</div>
//           </div>
//         </div>

//         {/* Sparkle effect - Only on larger screens */}
//         <div className="absolute inset-0 pointer-events-none hidden sm:block">
//           {isHovered && [...Array(6)].map((_, i) => (
//             <div
//               key={i}
//               className="absolute animate-ping"
//               style={{
//                 top: `${20 + Math.random() * 60}%`,
//                 left: `${20 + Math.random() * 60}%`,
//                 animationDelay: `${i * 200}ms`,
//                 animationDuration: '1s'
//               }}
//             >
//               <Sparkles className="w-3 h-3 sm:w-4 sm:h-4 text-white opacity-60" />
//             </div>
//           ))}
//         </div>
//       </div>
      
//       <div className="p-4 sm:p-6 lg:p-8 relative z-0">
//         <h3 className={`text-lg sm:text-xl font-bold text-gray-900 mb-3 sm:mb-4 group-hover:${accentColors.text} transition-colors duration-300 transform group-hover:scale-105`}>
//           {service.title}
//         </h3>
        
//         <p className="text-sm sm:text-base text-gray-600 leading-relaxed mb-4 sm:mb-6 line-clamp-3 group-hover:text-gray-700 transition-colors duration-300">
//           {service.description}
//         </p>
        
//         <div className="flex flex-wrap gap-1.5 sm:gap-2 mb-6 sm:mb-8">
//           {service.features.slice(0, 3).map((feature, idx) => (
//             <span 
//               key={idx} 
//               className={`px-2 sm:px-3 py-1 sm:py-2 bg-blue-50 ${accentColors.text} text-xs sm:text-sm rounded-full transform hover:scale-105 transition-all duration-200 cursor-pointer hover:shadow-md opacity-0 group-hover:opacity-100`}
//               style={{ 
//                 animationDelay: `${idx * 100}ms`,
//                 transitionDelay: `${idx * 50}ms`
//               }}
//             >
//               {feature}
//             </span>
//           ))}
//           {service.features.length > 3 && (
//             <span className="px-2 sm:px-3 py-1 sm:py-2 bg-gray-100 text-gray-600 text-xs sm:text-sm rounded-full opacity-0 group-hover:opacity-100 transition-all duration-300" style={{ transitionDelay: '200ms' }}>
//               +{service.features.length - 3} more
//             </span>
//           )}
//         </div>
        
//         <button className={`group/btn w-full flex items-center justify-center gap-2 sm:gap-3 px-4 sm:px-6 lg:px-8 py-3 sm:py-4 bg-gradient-to-r ${service.color} text-white font-bold rounded-xl sm:rounded-2xl hover:shadow-2xl ${accentColors.shadow} transition-all duration-300 transform hover:scale-105 hover:-translate-y-1 relative overflow-hidden text-sm sm:text-base`}>
//           <span className="relative z-0">Get Started</span>
//           <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 group-hover/btn:translate-x-1 transition-transform relative z-0" />
          
//           {/* Button ripple effect */}
//           <div className="absolute inset-0 bg-white opacity-0 group-hover/btn:opacity-20 transition-opacity duration-300 rounded-xl sm:rounded-2xl"></div>
          
//           {/* Button shine effect */}
//           <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent transform -skew-x-12 -translate-x-full group-hover/btn:translate-x-full transition-transform duration-1000"></div>
          
//           {/* Pulse ring - Only on larger screens */}
//           <div className={`absolute inset-0 rounded-xl sm:rounded-2xl opacity-0 group-hover/btn:opacity-100 group-hover/btn:animate-ping bg-gradient-to-r ${service.color} hidden sm:block`}></div>
//         </button>
//       </div>

//       {/* Floating action button - Only on larger screens */}
//       <div className="absolute top-4 sm:top-6 right-4 sm:right-6 opacity-0 group-hover:opacity-100 transition-all duration-300 transform scale-75 group-hover:scale-100 hidden sm:block">
//         <button className={`p-2 sm:p-3 ${accentColors.bg} text-white rounded-full shadow-lg hover:shadow-xl transform hover:scale-110 transition-all duration-200 hover:rotate-12`}>
//           <Play className="w-3 h-3 sm:w-4 sm:h-4" />
//         </button>
//       </div>

//       {/* Corner decoration - Only on larger screens */}
//       <div className="absolute top-0 right-0 w-16 sm:w-20 h-16 sm:h-20 overflow-hidden hidden sm:block">
//         <div className={`absolute top-0 right-0 w-0 h-0 border-t-[16px] sm:border-t-[20px] border-r-[16px] sm:border-r-[20px] border-t-transparent ${accentColors.border} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}></div>
//       </div>

//       {/* Bottom glow effect - Only on larger screens */}
//       <div className={`absolute bottom-0 left-1/2 transform -translate-x-1/2 w-3/4 h-1 bg-gradient-to-r ${service.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-sm hidden sm:block`}></div>
//     </div>
//   );
// };

// export default ServicesPage;



'use client'
import React, { useState, useEffect, useMemo, useRef } from 'react';
import { Search, Filter, Grid, List, ArrowRight, Star, Zap, Users, Award, X, Eye, Heart, Sparkles, Play } from 'lucide-react';
import GetInTouch from '../GetInTouch';
import { serviceData } from './data';
import Button from '../common/Button';

// Intersection Observer Hook
const useIntersectionObserver = (options = {}) => {
  const [isIntersecting, setIsIntersecting] = useState(false);
  const elementRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      setIsIntersecting(entry.isIntersecting);
    }, { threshold: 0.1, ...options });

    const currentElement = elementRef.current;
    if (currentElement) {
      observer.observe(currentElement);
    }

    return () => {
      if (currentElement) {
        observer.unobserve(currentElement);
      }
    };
  }, []);

  return [elementRef, isIntersecting];
};

const ServicesPage = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [viewMode, setViewMode] = useState('grid');
  const [sortBy, setSortBy] = useState('default');
  const [heroRef, heroVisible] = useIntersectionObserver();
  const [servicesRef, servicesVisible] = useIntersectionObserver();

  // Get unique categories
  const categories = useMemo(() => {
    const cats = ['All', ...new Set(serviceData.map(service => service.category))];
    return cats;
  }, []);

  // Filter and search services
  const filteredServices = useMemo(() => {
    let filtered = serviceData.filter(service => {
      const matchesSearch = service.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           service.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           service.features.some(feature => feature.toLowerCase().includes(searchTerm.toLowerCase()));
      
      const matchesCategory = selectedCategory === 'All' || service.category === selectedCategory;
      
      return matchesSearch && matchesCategory;
    });

    // Sort services
    if (sortBy === 'name') {
      filtered.sort((a, b) => a.title.localeCompare(b.title));
    } else if (sortBy === 'category') {
      filtered.sort((a, b) => a.category.localeCompare(b.category));
    }

    return filtered;
  }, [searchTerm, selectedCategory, sortBy]);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <GetInTouch
        sectionName='Our Services'
        sectionDescription='Discover our comprehensive range of digital solutions designed to elevate your business'
      />

      {/* Enhanced Search and Filter Section */}
      <section className="py-6 sm:py-8 lg:py-12 shadow-sm relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-primary-white/30 to-primary-white/50"></div>
        
        <div className="relative z-0 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Mobile-First Layout */}
          <div className="space-y-4 lg:space-y-0 lg:flex lg:gap-6 lg:items-center lg:justify-between">
            
            {/* Enhanced Search Bar */}
            <div className="relative flex-1 max-w-full lg:max-w-2xl group">
              <Search className="absolute left-3 sm:left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4 sm:w-5 sm:h-5 group-focus-within:text-primary transition-colors" />
              <input
                type="text"
                placeholder="Search services, features, or keywords..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 sm:pl-12 pr-10 sm:pr-4 py-3 sm:py-4 border border-gray-300 rounded-xl sm:rounded-2xl focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-300 text-sm sm:text-base lg:text-lg shadow-lg hover:shadow-xl focus:shadow-2xl bg-white/80 backdrop-blur-sm"
              />
              {searchTerm && (
                <button
                  onClick={() => setSearchTerm('')}
                  className="absolute right-3 sm:right-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 p-1 hover:bg-gray-100 rounded-full transition-all"
                >
                  <X className="w-4 h-4 sm:w-5 sm:h-5" />
                </button>
              )}
            </div>

            {/* Enhanced Controls - Responsive Layout */}
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
              
              {/* First Row: Category and Sort on Mobile */}
              <div className="flex gap-3 sm:gap-4">
                {/* Category Filter */}
                <div className="relative flex-1 sm:flex-none">
                  <select
                    value={selectedCategory}
                    onChange={(e) => setSelectedCategory(e.target.value)}
                    className="w-full sm:w-auto px-3 sm:px-4 py-2.5 sm:py-3 border border-gray-300 rounded-lg sm:rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent appearance-none bg-white min-w-0 sm:min-w-40 shadow-lg hover:shadow-xl transition-shadow cursor-pointer text-sm sm:text-base"
                  >
                    {categories.map(category => (
                      <option key={category} value={category}>{category}</option>
                    ))}
                  </select>
                </div>

                {/* Sort */}
                <div className="relative flex-1 sm:flex-none">
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="w-full sm:w-auto px-3 sm:px-4 py-2.5 sm:py-3 border border-gray-300 rounded-lg sm:rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent appearance-none bg-white shadow-lg hover:shadow-xl transition-shadow cursor-pointer text-sm sm:text-base"
                  >
                    <option value="default">Default</option>
                    <option value="name">Sort by Name</option>
                    <option value="category">Sort by Category</option>
                  </select>
                </div>
              </div>

              {/* Enhanced View Toggle */}
              <div className="flex bg-gray-100 rounded-lg sm:rounded-xl p-1 shadow-lg self-start sm:self-auto">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`p-2.5 sm:p-3 rounded-md sm:rounded-lg transition-all duration-300 ${viewMode === 'grid' ? 'bg-white shadow-md text-primary scale-105' : 'text-gray-500 hover:text-gray-700'}`}
                >
                  <Grid className="w-4 h-4 sm:w-5 sm:h-5" />
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`p-2.5 sm:p-3 rounded-md sm:rounded-lg transition-all duration-300 ${viewMode === 'list' ? 'bg-white shadow-md text-primary scale-105' : 'text-gray-500 hover:text-gray-700'}`}
                >
                  <List className="w-4 h-4 sm:w-5 sm:h-5" />
                </button>
              </div>
            </div>
          </div>

          {/* Enhanced Results Count */}
          <div className="mt-4 sm:mt-6 text-sm sm:text-base text-gray-600 font-medium">
            {filteredServices.length === serviceData.length 
              ? `Showing all ${filteredServices.length} services`
              : `Found ${filteredServices.length} of ${serviceData.length} services`
            }
          </div>
        </div>
      </section>

      {/* Enhanced Services Grid/List */}
      <section ref={servicesRef} className="py-8 sm:py-12 lg:py-16 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary-white/20 to-transparent"></div>
        
        <div className="relative z-0 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {filteredServices.length > 0 ? (
            <div className={viewMode === 'grid' 
              ? "grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-6 lg:gap-8" 
              : "space-y-4 sm:space-y-6"
            }>
              {filteredServices.map((service, index) => (
                <ServiceCard 
                  key={service.id} 
                  service={service} 
                  viewMode={viewMode}
                  index={index}
                  isVisible={servicesVisible}
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-12 sm:py-16">
              <div className="w-20 h-20 sm:w-24 sm:h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4 shadow-xl">
                <Search className="w-10 h-10 sm:w-12 sm:h-12 text-gray-400" />
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-2">No services found</h3>
              <p className="text-sm sm:text-base text-gray-600 mb-6 px-4">
                Try adjusting your search terms or filters to find what you're looking for.
              </p>
              <button
                onClick={() => {
                  setSearchTerm('');
                  setSelectedCategory('All');
                }}
                className="px-6 sm:px-8 py-3 sm:py-4 bg-gradient-to-r from-primary to-dark-blue text-white rounded-lg sm:rounded-xl hover:from-dark-blue hover:to-primary transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-xl text-sm sm:text-base"
              >
                Clear All Filters
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

// Enhanced Service Card Component
const ServiceCard = ({ service, viewMode, index, isVisible }) => {
  const [isHovered, setIsHovered] = useState(false);
  const [cardRef, cardVisible] = useIntersectionObserver();

  if (viewMode === 'list') {
    return (
      <div 
        ref={cardRef}
        className="bg-white rounded-2xl sm:rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-500 overflow-hidden border border-gray-100 flex flex-col lg:flex-row group relative"
        style={{
          opacity: cardVisible ? 1 : 0,
          transform: cardVisible ? 'translateX(0)' : 'translateX(-50px)',
          transitionDelay: `${index * 100}ms`
        }}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {/* Animated background gradient */}
        {/* <div className="absolute inset-0 bg-gradient-to-r from-primary to-dark-blue opacity-0 group-hover:opacity-5 transition-opacity duration-500"></div> */}
        
        <div className="lg:w-1/3 h-48 sm:h-64 lg:h-auto relative overflow-hidden">
          <img
            src={service.imageSrc}
            alt={service.title}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
          
          {/* Overlay effects */}
          {/* <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div> */}
          
          <div className="absolute top-3 sm:top-4 left-3 sm:left-4">
            <span className="px-3 sm:px-4 py-1.5 sm:py-2 bg-primary text-white text-xs font-bold rounded-full backdrop-blur-sm bg-opacity-90 transform group-hover:scale-110 transition-transform duration-300">
              {service.category}
            </span>
          </div>

          {/* Floating icons - Hidden on small screens */}
          <div className="absolute top-3 sm:top-4 right-3 sm:right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 hidden sm:block">
            <div className="flex flex-col gap-2">
              <div className="p-1.5 sm:p-2 bg-white/20 backdrop-blur-sm rounded-full">
                <Eye className="w-3 h-3 sm:w-4 sm:h-4 text-white" />
              </div>
              <div className="p-1.5 sm:p-2 bg-white/20 backdrop-blur-sm rounded-full">
                <Heart className="w-3 h-3 sm:w-4 sm:h-4 text-white" />
              </div>
            </div>
          </div>
        </div>
        
        <div className="flex-1 p-4 sm:p-6 lg:p-8 relative z-0">
          <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start mb-4 sm:mb-6">
            <h3 className="text-lg sm:text-xl lg:text-2xl font-bold text-gray-900 mb-2 sm:mb-3 group-hover:text-black transition-colors duration-300">
              {service.title}
            </h3>
            <div className="text-left sm:text-right">
              <div className="text-lg sm:text-xl font-bold text-primary transform group-hover:scale-110 transition-transform duration-300">
                {service.price}
              </div>
              <div className="text-xs sm:text-sm text-gray-500">{service.duration}</div>
            </div>
          </div>
          
          <p className="text-sm sm:text-base text-gray-600 leading-relaxed mb-4 sm:mb-6 group-hover:text-gray-700 transition-colors duration-300">
            {service.description}
          </p>
          
          <div className="flex flex-wrap gap-2 mb-6 sm:mb-8">
            {service.features.map((feature, idx) => (
              <span 
                key={idx} 
                className="px-2 sm:px-3 lg:px-4 py-1 sm:py-1.5 lg:py-2 bg-primary-white text-primary text-xs sm:text-sm rounded-full transform hover:scale-105 transition-all duration-200 cursor-pointer hover:shadow-md border border-primary/20"
                style={{ animationDelay: `${idx * 50}ms` }}
              >
                {feature}
              </span>
            ))}
          </div>
          
          <button className="group/btn flex items-center gap-2 sm:gap-3 px-4 sm:px-6 lg:px-8 py-3 sm:py-4 bg-gradient-to-r from-primary to-dark-blue text-white font-bold rounded-xl sm:rounded-2xl hover:shadow-xl shadow-primary/25 transition-all duration-300 transform hover:scale-105 hover:-translate-y-1 relative overflow-hidden text-sm sm:text-base">
            <span className="relative z-0">Learn More</span>
            <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 group-hover/btn:translate-x-1 transition-transform relative z-0" />
            
            {/* Button shine effect */}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent transform -skew-x-12 -translate-x-full group-hover/btn:translate-x-full transition-transform duration-700"></div>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div 
      ref={cardRef}
      className="group bg-white rounded-2xl sm:rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-500 overflow-hidden border border-gray-100 hover:border-primary/30 transform hover:-translate-y-2 sm:hover:-translate-y-4 relative"
      style={{
        opacity: cardVisible ? 1 : 0,
        transform: cardVisible ? 'translateY(0)' : 'translateY(50px)',
        transitionDelay: `${index * 100}ms`
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Animated background gradient */}
      {/* <div className="absolute inset-0 bg-gradient-to-br from-primary to-dark-blue opacity-0 group-hover:opacity-5 transition-opacity duration-500"></div> */}
      
      {/* Glowing border effect - Only on larger screens */}
      {/* <div className="absolute inset-0 rounded-2xl sm:rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-r from-primary to-dark-blue blur-xl -z-0 transform scale-105 hidden sm:block"></div> */}

      <div className="relative h-48 sm:h-56 lg:h-72 overflow-hidden">
        <img
          src={service.imageSrc}
          alt={service.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        
        {/* Multiple overlay effects */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-dark-blue/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
        
        <div className="absolute top-3 sm:top-4 left-3 sm:left-4">
          <span className="px-3 sm:px-4 py-1.5 sm:py-2 bg-primary text-white text-xs font-bold rounded-full backdrop-blur-sm bg-opacity-90 transform group-hover:scale-110 transition-all duration-300 shadow-lg">
            {service.category}
          </span>
        </div>
        
        {/* Floating icons - Hidden on small screens */}
        <div className="absolute top-3 sm:top-4 right-3 sm:right-4 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-x-4 group-hover:translate-x-0 hidden sm:block">
          <div className="flex flex-col gap-2">
            <div className="p-1.5 sm:p-2 bg-white/20 backdrop-blur-sm rounded-full hover:bg-white/30 transition-colors cursor-pointer">
              <Eye className="w-3 h-3 sm:w-4 sm:h-4 text-white" />
            </div>
            <div className="p-1.5 sm:p-2 bg-white/20 backdrop-blur-sm rounded-full hover:bg-white/30 transition-colors cursor-pointer">
              <Heart className="w-3 h-3 sm:w-4 sm:h-4 text-white" />
            </div>
          </div>
        </div>

        {/* Price overlay */}
        <div className="absolute bottom-3 sm:bottom-4 right-3 sm:right-4 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-4 group-hover:translate-y-0">
          <div className="text-right text-white backdrop-blur-sm bg-black/20 rounded-lg sm:rounded-xl p-2 sm:p-3">
            <div className="text-sm sm:text-base lg:text-lg font-bold">{service.price}</div>
            <div className="text-xs sm:text-sm opacity-90">{service.duration}</div>
          </div>
        </div>

        {/* Sparkle effect - Only on larger screens */}
        <div className="absolute inset-0 pointer-events-none hidden sm:block">
          {isHovered && [...Array(6)].map((_, i) => (
            <div
              key={i}
              className="absolute animate-ping"
              style={{
                top: `${20 + Math.random() * 60}%`,
                left: `${20 + Math.random() * 60}%`,
                animationDelay: `${i * 200}ms`,
                animationDuration: '1s'
              }}
            >
              <Sparkles className="w-3 h-3 sm:w-4 sm:h-4 text-white opacity-60" />
            </div>
          ))}
        </div>
      </div>
      
      <div className="p-4 sm:p-6 lg:p-8 relative z-0">
        <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-3 sm:mb-4 group-hover:text-primary transition-colors duration-300 transform group-hover:scale-105">
          {service.title}
        </h3>
        
        <p className="text-sm sm:text-base text-gray-600 leading-relaxed mb-4 sm:mb-6 line-clamp-3 group-hover:text-gray-700 transition-colors duration-300">
          {service.description}
        </p>
        
        <div className="flex flex-wrap gap-1.5 sm:gap-2 mb-6 sm:mb-8">
          {service.features.slice(0, 3).map((feature, idx) => (
            <span 
              key={idx} 
              className="px-2 sm:px-3 py-1 sm:py-2 bg-primary-white text-primary text-xs sm:text-sm rounded-full transform hover:scale-105 transition-all duration-200 cursor-pointer hover:shadow-md opacity-0 group-hover:opacity-100 border border-primary/20"
              style={{ 
                animationDelay: `${idx * 100}ms`,
                transitionDelay: `${idx * 50}ms`
              }}
            >
              {feature}
            </span>
          ))}
          {service.features.length > 3 && (
            <span className="px-2 sm:px-3 py-1 sm:py-2 bg-gray-100 text-gray-600 text-xs sm:text-sm rounded-full opacity-0 group-hover:opacity-100 transition-all duration-300" style={{ transitionDelay: '200ms' }}>
              +{service.features.length - 3} more
            </span>
          )}
        </div>
        
        <Button link={'/contact'} className="group/btn w-full ">
          <span className="relative z-0">Contact Now</span>
          <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 group-hover/btn:translate-x-1 transition-transform relative z-0" />
         </Button>
      </div>

      {/* Floating action button - Only on larger screens */}
      <div className="absolute top-4 sm:top-6 right-4 sm:right-6 opacity-0 group-hover:opacity-100 transition-all duration-300 transform scale-75 group-hover:scale-100 hidden sm:block">
        <button className="p-2 sm:p-3 bg-primary text-white rounded-full shadow-lg hover:shadow-xl transform hover:scale-110 transition-all duration-200 hover:rotate-12">
          <Play className="w-3 h-3 sm:w-4 sm:h-4" />
        </button>
      </div>

      {/* Corner decoration - Only on larger screens */}
      <div className="absolute top-0 right-0 w-16 sm:w-20 h-16 sm:h-20 overflow-hidden hidden sm:block">
        <div className="absolute top-0 right-0 w-0 h-0 border-t-[16px] sm:border-t-[20px] border-r-[16px] sm:border-r-[20px] border-t-transparent border-r-primary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
      </div>

      {/* Bottom glow effect - Only on larger screens */}
      <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-3/4 h-1 bg-gradient-to-r from-primary to-dark-blue opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-sm hidden sm:block"></div>
    </div>
  );
};

export default ServicesPage;