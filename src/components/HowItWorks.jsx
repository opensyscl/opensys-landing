import React from "react";

function HowItWorks() {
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
            HOW IT WORKS?
          </p>
          <h2 className="text-3xl md:text-5xl font-bold text-heading mb-6">
            Easy Process To Get Started
          </h2>
          <p className="text-content text-lg leading-relaxed">
             Evaluate your progress regularly, make adjustments if necessary, and celebrate your successes along the way.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-12">
                <div className="flex flex-col sm:flex-row gap-6 group">
                <div className="shrink-0">
                    <div className="w-16 h-16 bg-primary text-white rounded-full flex items-center justify-center shadow-lg transition-transform group-hover:scale-110">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                        <path d="M20 18C21.1 18 22 17.1 22 16V6C22 4.9 21.1 4 20 4H4C2.9 4 2 4.9 2 6V16C2 17.1 2.9 18 4 18H0V20H24V18H20ZM4 6H20V16H4V6Z"/>
                    </svg>
                    </div>
                </div>
                <div>
                    <h3 className="text-xl font-bold text-heading mb-3 transition-colors group-hover:text-primary">
                      Create your account
                    </h3>
                    <p className="text-content mb-4 leading-relaxed">
                      When creating an account, you will typically need to provide some personal information like your name, email address.
                    </p>
                    <a href="#" className="inline-flex items-center text-primary font-semibold hover:text-primary-dark transition-colors">
                      Read More 
                      <svg className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path></svg>
                    </a>
                </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-6 group">
                <div className="shrink-0">
                    <div className="w-16 h-16 bg-white border border-border text-heading rounded-full flex items-center justify-center shadow-sm transition-all group-hover:bg-primary group-hover:text-white group-hover:border-primary group-hover:scale-110">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                        <path d="M3 20.5V3.5C3 2.91 3.34 2.39 3.84 2.15L13.69 12L3.84 21.85C3.34 21.6 3 21.09 3 20.5ZM5.81 12.45H5.82L15.42 15.54L18.73 16.6C19.86 16.96 19.86 18.52 18.73 18.88L5.3 23.2C5.07 23.27 4.83 23.14 4.75 22.92C4.7 22.78 4.7 22.63 4.75 22.49L5.81 12.45ZM5.81 11.55H5.82L15.42 8.46L18.73 7.4C19.86 7.04 19.86 5.48 18.73 5.12L5.3 0.8C5.07 0.73 4.83 0.86 4.75 1.08C4.7 1.22 4.7 1.37 4.75 1.51L5.81 11.55Z"/>
                    </svg>
                    </div>
                </div>
                <div>
                    <h3 className="text-xl font-bold text-heading mb-3 transition-colors group-hover:text-primary">
                      Install our tracking app
                    </h3>
                    <p className="text-content mb-4 leading-relaxed">
                      Our tracking app provides essential monitoring and tracking features to help you keep tabs on your loved ones.
                    </p>
                    <a href="#" className="inline-flex items-center text-primary font-semibold hover:text-primary-dark transition-colors">
                      Read More 
                      <svg className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path></svg>
                    </a>
                </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-6 group">
                <div className="shrink-0">
                    <div className="w-16 h-16 bg-white border border-border text-heading rounded-full flex items-center justify-center shadow-sm transition-all group-hover:bg-primary group-hover:text-white group-hover:border-primary group-hover:scale-110">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                        <path d="M19 4H5C3.89 4 3 4.9 3 6V18C3 19.1 3.89 20 5 20H19C20.1 20 21 19.1 21 18V6C21 4.9 20.1 4 19 4ZM19 18H5V8H19V18ZM5 6H19V8H5V6ZM6 10H8V12H6V10ZM9 10H11V12H9V10ZM12 10H14V12H12V10ZM15 10H17V12H15V10Z"/>
                    </svg>
                    </div>
                </div>
                <div>
                    <h3 className="text-xl font-bold text-heading mb-3 transition-colors group-hover:text-primary">
                      Start tracking your website
                    </h3>
                    <p className="text-content mb-4 leading-relaxed">
                      As a website owner, it is important to track your website's performance to ensure it is meeting your goals.
                    </p>
                    <a href="#" className="inline-flex items-center text-primary font-semibold hover:text-primary-dark transition-colors">
                      Read More 
                      <svg className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path></svg>
                    </a>
                </div>
                </div>
            </div>

            <div className="relative flex justify-center lg:justify-end origin-bottom transition-transform duration-700 hover:-translate-y-2">
                <div className="relative">
                    <div className="absolute top-0 right-0 w-full h-full bg-linear-to-tr from-bg-blue-1 to-bg-blue-2 rounded-4xl transform translate-x-4 -translate-y-4 -z-10 blur-xl opacity-60"></div>
                    <img 
                        src="/assets/image-1-1.png" 
                        alt="Mobile App Interface" 
                        className="w-full max-w-[500px] h-auto object-contain drop-shadow-2xl hover:scale-105 transition-transform duration-500 rounded-3xl"
                    />
                </div>
            </div>
        </div>

      </div>
    </section>
  );
}

export default HowItWorks;
