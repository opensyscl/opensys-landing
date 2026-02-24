import React from "react";

function Features() {
  return (
    <section className="py-24 bg-white relative overflow-hidden">
     <div className="absolute top-16 left-0 pointer-events-none select-none hidden lg:block animate-pulse duration-3000">
       <img
        src="https://themepanthers.com/nioland/d1/wp-content/uploads/2023/08/pattern-1.png"
        alt=""
        className=""
      />
     </div>

      <div className="absolute top-32 right-0 pointer-events-none hidden lg:block animate-shakeY">
        <img 
          decoding="async" 
          src="/assets/pattern-2-min.png" 
          className="" 
          alt="Decorative Pattern Right" 
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="text-sm font-semibold tracking-wider text-primary uppercase mb-3">
            FEATURES
          </p>
          <h2 className="text-3xl md:text-5xl font-bold text-heading mb-6">
            Discover Powerful Features
          </h2>
          <p className="text-content text-lg leading-relaxed">
            One of the most useful features is automation. Many tasks can be automated, 
            freed up time is created as a result allowing us to concentrate on more essential things.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
          
          <div className="bg-[#EDF2FA] rounded-[32px] p-10 pt-12 relative overflow-hidden flex flex-col justify-between group">
            <div className="mb-12 relative z-10 w-4/5">
              <div className="w-14 h-14 bg-primary text-white rounded-full flex items-center justify-center shadow-lg mb-8 transition-transform group-hover:-translate-y-1">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 2C6.48 2 2 6.48 2 12C2 17.52 6.48 22 12 22C17.52 22 22 17.52 22 12C22 6.48 17.52 2 12 2ZM11 19.93C7.06 19.43 4 16.05 4 12C4 7.95 7.06 4.57 11 4.07V19.93ZM13 4.07C16.03 4.48 18.53 6.61 19.54 9.5H13V4.07ZM13 19.93V11.5H19.93C19.54 15.34 16.59 18.47 13 19.93Z"/>
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-heading mb-4">Advance Analytics</h3>
              <p className="text-content mb-6 leading-relaxed">
                Advanced analytics goes beyond descriptive analytics, which simply describe what happened in the past, to also incorporate predictive and prescriptive analytics.
              </p>
              <a href="#" className="inline-flex items-center text-primary font-semibold hover:text-primary-dark transition-colors">
                Learn More 
                <svg className="ml-2 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path></svg>
              </a>
            </div>
            
            <div className="w-[110%] -ml-10 -mb-10 mt-auto origin-bottom-left transition-transform duration-500 group-hover:scale-105">
              <img src="/assets/icon-box-1.png" alt="Analytics Chart" className="w-full h-auto object-cover rounded-tr-xl shadow-2xl" />
            </div>
          </div>

          <div className="bg-[#EDF2FA] rounded-[32px] p-10 pt-12 relative overflow-hidden flex flex-col justify-between group">
            <div className="mb-12 relative z-10 w-4/5">
              <div className="w-14 h-14 bg-primary text-white rounded-full flex items-center justify-center shadow-lg mb-8 transition-transform group-hover:-translate-y-1">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                  <path d="M14 2H6C4.9 2 4.01 2.9 4.01 4L4 20C4 21.1 4.89 22 5.99 22H18C19.1 22 20 21.1 20 20V8L14 2ZM16 18H8V16H16V18ZM16 14H8V12H16V14ZM13 9V3.5L18.5 9H13Z"/>
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-heading mb-4">Automated Reports</h3>
              <p className="text-content mb-6 leading-relaxed">
                The report can be generated in different formats, such as PDF, Excel, or CSV, and can include various types of data, such as performance metrics, financial information, or customer feedback.
              </p>
              <a href="#" className="inline-flex items-center text-primary font-semibold hover:text-primary-dark transition-colors">
                Learn More 
                <svg className="ml-2 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path></svg>
              </a>
            </div>
            
            <div className="w-[110%] -mr-10 -mb-10 mt-auto ml-auto origin-bottom-right transition-transform duration-500 group-hover:scale-105">
              <img src="/assets/icon-box-2.png" alt="Report Chart" className="w-full h-auto object-cover rounded-tl-xl shadow-2xl" />
            </div>
          </div>

        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          
          <div className="bg-[#EDF2FA] rounded-[32px] p-10 transition-shadow duration-300 hover:shadow-xl">
            <div className="w-14 h-14 bg-[#FDB52A] text-white rounded-full flex items-center justify-center shadow-md mb-8">
               <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                 <path d="M12 2C6.48 2 2 6.48 2 12C2 17.52 6.48 22 12 22C17.52 22 22 17.52 22 12C22 6.48 17.52 2 12 2ZM15.82 16.24L12 14.33L8.18 16.24L8.83 11.97L5.82 8.9L10.03 8.24L12 4L13.97 8.24L18.18 8.9L15.17 11.97L15.82 16.24Z"/>
               </svg>
            </div>
            <h3 className="text-xl font-bold text-heading mb-4">Retention Report</h3>
            <p className="text-content leading-relaxed">
              Organization is able to maintain its current employees and reduce the rate of within the company. This report can include a number of different factors, including employee satisfaction, opportunities.
            </p>
          </div>

          <div className="bg-[#EDF2FA] rounded-[32px] p-10 transition-shadow duration-300 hover:shadow-xl">
            <div className="w-14 h-14 bg-[#FA5B68] text-white rounded-full flex items-center justify-center shadow-md mb-8">
               <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                 <path d="M16 6L18.29 8.29L13.41 13.17L9.41 9.17L2 16.59L3.41 18L9.41 12L13.41 16L19.71 9.71L22 12V6H16Z"/>
               </svg>
            </div>
            <h3 className="text-xl font-bold text-heading mb-4">A/B Test Variants</h3>
            <p className="text-content leading-relaxed">
              A/B testing is a common method used to determine which of two or more variants of a marketing strategy or website design performs better. The variants are typically denoted as A and B variants maintain.
            </p>
          </div>

          <div className="bg-[#EDF2FA] rounded-[32px] p-10 transition-shadow duration-300 hover:shadow-xl">
            <div className="w-14 h-14 bg-[#2B5CFD] text-white rounded-full flex items-center justify-center shadow-md mb-8">
               <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                 <path d="M19.3 16.9C19.57 16.63 19.57 16.18 19.3 15.9L15.41 12L19.3 8.11C19.57 7.84 19.57 7.39 19.3 7.12L16.88 4.7C16.61 4.43 16.16 4.43 15.89 4.7L12 8.59L8.11 4.7C7.84 4.43 7.39 4.43 7.12 4.7L4.7 7.12C4.43 7.39 4.43 7.84 4.7 8.11L8.59 12L4.7 15.89C4.43 16.16 4.43 16.61 4.7 16.88L7.12 19.3C7.39 19.57 7.84 19.57 8.11 19.3L12 15.41L15.89 19.3C16.16 19.57 16.61 19.57 16.88 19.3L19.3 16.9ZM12 13.5C11.17 13.5 10.5 12.83 10.5 12C10.5 11.17 11.17 10.5 12 10.5C12.83 10.5 13.5 11.17 13.5 12C13.5 12.83 12.83 13.5 12 13.5Z"/>
               </svg>
            </div>
            <h3 className="text-xl font-bold text-heading mb-4">Integration Directory</h3>
            <p className="text-content leading-relaxed">
              An integration directory is a centralized platform that enables the exchange of data among various applications and systems within an organization. It provides a standardized approach to integration.
            </p>
          </div>

        </div>

        <div className="flex flex-wrap justify-center items-center gap-4">
          <a href="#" className="inline-flex items-center justify-center px-8 py-4 bg-primary text-white font-semibold rounded-lg hover:bg-primary-dark transition-colors shadow-md min-w-[200px]">
            Get Started
          </a>
          <a href="#" className="inline-flex items-center justify-center px-8 py-4 bg-white text-primary font-semibold rounded-lg border border-primary hover:bg-bg-blue-1 transition-colors min-w-[200px]">
            Explore All Features
          </a>
        </div>

      </div>
    </section>
  );
}

export default Features;
