import React from "react";

function Overview() {
  return (
    <section className="py-24 bg-white relative overflow-hidden text-center">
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
        
        <div className="max-w-3xl mx-auto mb-16">
          <p className="text-sm font-semibold tracking-wider text-primary uppercase mb-3">
            OVERVIEW
          </p>
          <h2 className="text-3xl md:text-5xl font-bold text-heading mb-6">
            All-In-One Analytics Tool
          </h2>
          <p className="text-content text-lg leading-relaxed">
            This can include website traffic, social media engagement, email marketing campaigns, and more.
          </p>
        </div>

        <div className="relative max-w-5xl mx-auto mb-16 rounded-4xl overflow-hidden bg-[#EDF2FA] min-h-[400px] md:min-h-[500px] lg:min-h-[600px] flex items-end justify-center">
            
            <div className="absolute top-0 left-0 w-full h-full pointer-events-none z-0 overflow-hidden">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[150%] aspect-square rounded-full border-20 border-white/40"></div>
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full aspect-square rounded-full border-20 border-[#D3E1FF] opacity-50"></div>
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60%] aspect-square rounded-full border-20 border-[#D3E1FF] opacity-80"></div>
            </div>

            <div className="absolute top-8 left-8 z-20">
                <img src="/assets/logo-1.png" alt="NioLand Logo" className="h-8 md:h-10 object-contain drop-shadow-sm" />
            </div>

            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-30">
                <a href="#" className="w-20 h-20 bg-white rounded-full flex items-center justify-center shadow-2xl transition-transform hover:scale-110 group animate-pulse duration-2000">
                     <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-primary ml-1 group-hover:scale-110 transition-transform">
                        <path d="M8 5V19L19 12L8 5Z" fill="currentColor"/>
                     </svg>
                </a>
            </div>

            <img 
                src="/assets/image-1-2.png" 
                alt="Man using phone" 
                className="w-full max-w-[700px] object-cover relative z-10 mx-auto"
                style={{ 
                    maskImage: 'linear-gradient(to bottom, black 80%, transparent 100%)',
                    WebkitMaskImage: 'linear-gradient(to bottom, black 80%, transparent 100%)'
                }}
            />
        </div>

        <div className="flex flex-wrap justify-center items-center gap-4">
          <a href="#" className="inline-flex items-center justify-center px-8 py-4 bg-primary text-white font-semibold rounded-lg hover:bg-primary-dark transition-colors shadow-md min-w-[200px]">
            Get Started
          </a>
          <a href="#" className="inline-flex items-center justify-center px-8 py-4 bg-white text-primary font-semibold rounded-lg border border-primary hover:bg-bg-blue-1 transition-colors min-w-[200px]">
            Learn More
          </a>
        </div>

      </div>
    </section>
  );
}

export default Overview;
