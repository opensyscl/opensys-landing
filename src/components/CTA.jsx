import React from "react";

function CTA() {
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
        
        <div className="bg-primary rounded-[40px] p-10 md:p-16 relative overflow-hidden flex flex-col lg:flex-row items-center justify-between gap-12 shadow-2xl">
            
            <div className="absolute top-0 right-0 w-full lg:w-1/2 h-full bg-linear-to-bl from-white/10 to-transparent pointer-events-none"></div>

            <div className="relative z-10 lg:w-1/2 text-left">
                <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-10 leading-tight">
                    Start tracking your user analytics to boost your business
                </h2>
                
                <div className="flex flex-wrap items-center gap-4">
                    <a href="#" className="inline-flex items-center justify-center px-8 py-4 bg-white text-primary font-bold rounded-lg hover:bg-gray-100 transition-colors shadow-md min-w-[180px]">
                        Get Started
                    </a>
                    <a href="#" className="inline-flex items-center justify-center px-8 py-4 bg-transparent text-white font-bold rounded-lg border border-white/50 hover:bg-white/10 transition-colors min-w-[180px]">
                        Learn More
                    </a>
                </div>
            </div>

            <div className="relative z-10 lg:w-1/2 flex justify-center lg:justify-end">
                <img 
                    src="/assets/image-1-3.png" 
                    alt="Analytics Dashboard Preview" 
                    className="w-full max-w-[600px] h-auto object-contain drop-shadow-2xl animate-shakeY" 
                />
            </div>

        </div>

      </div>
    </section>
  );
}

export default CTA;
