import React from "react";

function Reviews() {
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
        
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-12 mb-24 pb-16 border-b border-border">
            <div className="lg:w-1/3">
                <h2 className="text-3xl font-bold text-heading leading-tight">
                    More than 1M+ people around the world are already using NioLand actively
                </h2>
            </div>
            
            <div className="lg:w-2/3 grid grid-cols-1 sm:grid-cols-3 gap-8 w-full text-center">
                <div className="flex flex-col items-center justify-center">
                    <div className="flex items-baseline gap-1 mb-2">
                        <span className="text-5xl font-bold text-heading">989</span>
                        <span className="text-2xl font-bold text-heading">K</span>
                    </div>
                    <p className="text-content text-lg font-medium">Active Downloads</p>
                </div>
                
                <div className="flex flex-col items-center justify-center relative sm:after:content-[''] sm:after:w-px sm:after:h-16 sm:after:bg-border border-l-0 sm:border-l sm:border-r border-border sm:after:absolute sm:after:left-0 sm:before:content-[''] sm:before:w-px sm:before:h-16 sm:before:bg-border sm:before:absolute sm:before:right-0">
                    <div className="flex items-baseline gap-1 mb-2">
                        <span className="text-5xl font-bold text-heading">95</span>
                        <span className="text-2xl font-bold text-heading">%</span>
                    </div>
                    <p className="text-content text-lg font-medium">Average Rating</p>
                </div>
                
                <div className="flex flex-col items-center justify-center">
                    <div className="flex items-baseline gap-1 mb-2">
                        <span className="text-5xl font-bold text-heading">60</span>
                        <span className="text-2xl font-bold text-heading">K</span>
                    </div>
                    <p className="text-content text-lg font-medium">Active Users</p>
                </div>
            </div>
        </div>

        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="text-sm font-semibold tracking-wider text-primary uppercase mb-3">
            REVIEWS
          </p>
          <h2 className="text-3xl md:text-5xl font-bold text-heading mb-6">
            What Our Customers Are Saying
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            
            <div className="bg-white rounded-[32px] p-10 border border-border shadow-sm hover:shadow-xl transition-shadow duration-300 relative group flex flex-col h-full">
                
                <div className="absolute bottom-8 right-8 text-[#EDF2FA] opacity-50 transition-opacity duration-300 group-hover:opacity-100">
                    <svg width="60" height="60" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                        <path d="M14.017 18L14.017 10.609C14.017 4.905 17.748 1.039 23 0L23.995 2.151C21.563 3.068 20 5.789 20 8H24V18H14.017ZM0 18V10.609C0 4.905 3.748 1.038 9 0L9.996 2.151C7.563 3.068 6 5.789 6 8H9.983L9.983 18L0 18Z"/>
                    </svg>
                </div>

                <div className="relative z-10 grow flex flex-col">
                    <div className="flex gap-1 text-[#FDB52A] mb-6">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12 17.27L18.18 21L16.54 13.97L22 9.24L14.81 8.63L12 2L9.19 8.63L2 9.24L7.46 13.97L5.82 21L12 17.27Z"/></svg>
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12 17.27L18.18 21L16.54 13.97L22 9.24L14.81 8.63L12 2L9.19 8.63L2 9.24L7.46 13.97L5.82 21L12 17.27Z"/></svg>
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12 17.27L18.18 21L16.54 13.97L22 9.24L14.81 8.63L12 2L9.19 8.63L2 9.24L7.46 13.97L5.82 21L12 17.27Z"/></svg>
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12 17.27L18.18 21L16.54 13.97L22 9.24L14.81 8.63L12 2L9.19 8.63L2 9.24L7.46 13.97L5.82 21L12 17.27Z"/></svg>
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 17.27L18.18 21L16.54 13.97L22 9.24L14.81 8.63L12 2L9.19 8.63L2 9.24L7.46 13.97L5.82 21L12 17.27Z"/></svg>
                    </div>

                    <h3 className="text-xl font-bold text-heading mb-4 leading-snug">
                        Pricing is amazing for the small businesses around the world.
                    </h3>
                    <p className="text-content mb-8 grow leading-relaxed">
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Venenatis magna massa semper tristique. Lorem ipsum dolor sit amet,
                    </p>

                    <div className="flex items-center gap-4 mt-auto">
                        <img src="/assets/authour-2.jpeg" alt="Ivor Herbert" className="w-12 h-12 rounded-full object-cover" />
                        <div>
                            <h4 className="font-bold text-heading text-sm">Ivor Herbert</h4>
                            <p className="text-content text-xs">Manager, Airlines</p>
                        </div>
                    </div>
                </div>
            </div>

            <div className="bg-white rounded-[32px] p-10 border border-border shadow-sm hover:shadow-xl transition-shadow duration-300 relative group flex flex-col h-full">
                
                <div className="absolute bottom-8 right-8 text-[#EDF2FA] opacity-50 transition-opacity duration-300 group-hover:opacity-100">
                    <svg width="60" height="60" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                        <path d="M14.017 18L14.017 10.609C14.017 4.905 17.748 1.039 23 0L23.995 2.151C21.563 3.068 20 5.789 20 8H24V18H14.017ZM0 18V10.609C0 4.905 3.748 1.038 9 0L9.996 2.151C7.563 3.068 6 5.789 6 8H9.983L9.983 18L0 18Z"/>
                    </svg>
                </div>

                <div className="relative z-10 grow flex flex-col">
                    <div className="flex gap-1 text-[#FDB52A] mb-6">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12 17.27L18.18 21L16.54 13.97L22 9.24L14.81 8.63L12 2L9.19 8.63L2 9.24L7.46 13.97L5.82 21L12 17.27Z"/></svg>
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12 17.27L18.18 21L16.54 13.97L22 9.24L14.81 8.63L12 2L9.19 8.63L2 9.24L7.46 13.97L5.82 21L12 17.27Z"/></svg>
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12 17.27L18.18 21L16.54 13.97L22 9.24L14.81 8.63L12 2L9.19 8.63L2 9.24L7.46 13.97L5.82 21L12 17.27Z"/></svg>
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12 17.27L18.18 21L16.54 13.97L22 9.24L14.81 8.63L12 2L9.19 8.63L2 9.24L7.46 13.97L5.82 21L12 17.27Z"/></svg>
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 17.27L18.18 21L16.54 13.97L22 9.24L14.81 8.63L12 2L9.19 8.63L2 9.24L7.46 13.97L5.82 21L12 17.27Z"/></svg>
                    </div>

                    <h3 className="text-xl font-bold text-heading mb-4 leading-snug">
                        Great Service from a expert support system of NioLand.
                    </h3>
                    <p className="text-content mb-8 grow leading-relaxed">
                        The generated Lorem Ipsum is therefore always free from repetition, injected humour, or non-characteristic words etc.
                    </p>

                    <div className="flex items-center gap-4 mt-auto">
                        <img src="/assets/authour-3.jpeg" alt="Boris Elbert" className="w-12 h-12 rounded-full object-cover" />
                        <div>
                            <h4 className="font-bold text-heading text-sm">Boris Elbert</h4>
                            <p className="text-content text-xs">Green Tech</p>
                        </div>
                    </div>
                </div>
            </div>

            <div className="bg-white rounded-[32px] p-10 border border-border shadow-sm hover:shadow-xl transition-shadow duration-300 relative group flex flex-col h-full">
                
                <div className="absolute bottom-8 right-8 text-[#EDF2FA] opacity-50 transition-opacity duration-300 group-hover:opacity-100">
                    <svg width="60" height="60" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                        <path d="M14.017 18L14.017 10.609C14.017 4.905 17.748 1.039 23 0L23.995 2.151C21.563 3.068 20 5.789 20 8H24V18H14.017ZM0 18V10.609C0 4.905 3.748 1.038 9 0L9.996 2.151C7.563 3.068 6 5.789 6 8H9.983L9.983 18L0 18Z"/>
                    </svg>
                </div>

                <div className="relative z-10 grow flex flex-col">
                    <div className="flex gap-1 text-[#FDB52A] mb-6">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12 17.27L18.18 21L16.54 13.97L22 9.24L14.81 8.63L12 2L9.19 8.63L2 9.24L7.46 13.97L5.82 21L12 17.27Z"/></svg>
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12 17.27L18.18 21L16.54 13.97L22 9.24L14.81 8.63L12 2L9.19 8.63L2 9.24L7.46 13.97L5.82 21L12 17.27Z"/></svg>
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12 17.27L18.18 21L16.54 13.97L22 9.24L14.81 8.63L12 2L9.19 8.63L2 9.24L7.46 13.97L5.82 21L12 17.27Z"/></svg>
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12 17.27L18.18 21L16.54 13.97L22 9.24L14.81 8.63L12 2L9.19 8.63L2 9.24L7.46 13.97L5.82 21L12 17.27Z"/></svg>
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 17.27L18.18 21L16.54 13.97L22 9.24L14.81 8.63L12 2L9.19 8.63L2 9.24L7.46 13.97L5.82 21L12 17.27Z"/></svg>
                    </div>

                    <h3 className="text-xl font-bold text-heading mb-4 leading-snug">
                        We're building a better application now, thanks to NioLand.
                    </h3>
                    <p className="text-content mb-8 grow leading-relaxed">
                        Sed perspiciatis unonis este natus error sit volutate accusantium dolor laudant totam rem aperiam eaupsa abillo inven veritatis
                    </p>

                    <div className="flex items-center gap-4 mt-auto">
                        <img src="/assets/authour-1.jpeg" alt="Fleix Everard" className="w-12 h-12 rounded-full object-cover" />
                        <div>
                            <h4 className="font-bold text-heading text-sm">Fleix Everard</h4>
                            <p className="text-content text-xs">HR, Blue Soft Sol</p>
                        </div>
                    </div>
                </div>
            </div>

        </div>

        <div className="flex justify-center">
            <a href="#" className="inline-flex items-center justify-center px-8 py-3 bg-white text-primary font-semibold rounded-lg border border-primary hover:bg-bg-blue-1 transition-colors min-w-[200px]">
                See All Reviews
            </a>
        </div>

      </div>
    </section>
  );
}

export default Reviews;
