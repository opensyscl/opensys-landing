function Hero() {
  return (
    <section className="relative overflow-hidden bg-white pt-16 pb-0">
      <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-gradient-to-br from-bg-blue-2/60 to-transparent rounded-full blur-3xl -translate-x-1/2 -translate-y-1/4 pointer-events-none" />
      <div className="absolute top-20 right-0 w-[400px] h-[400px] bg-gradient-to-bl from-bg-blue-1/40 to-transparent rounded-full blur-3xl translate-x-1/3 pointer-events-none" />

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

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <p className="text-sm font-medium  uppercase text-primary mb-6">
          All in one analytics tool
        </p>
        <h1 className="text-2xl sm:text-5xl md:text-[64px] font-bold text-heading leading-tight">
          Presenting the next- <br />
          gen user{" "}
          <span className="relative inline-block italic">
            analytics
            <svg
              className="absolute -bottom-4 left-0 w-full"
              viewBox="0 0 200 23"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M3 19.004C33.1561 9.47909 114.175 -5.76732 197 9.44658"
                stroke="url(#hero_underline)"
                strokeWidth="6"
                strokeLinecap="round"
              />
              <defs>
                <linearGradient
                  id="hero_underline"
                  x1="3"
                  y1="11"
                  x2="3.9"
                  y2="24.2"
                  gradientUnits="userSpaceOnUse"
                >
                  <stop stopColor="#2B5CFD" />
                  <stop offset="1" stopColor="#1D3FAF" />
                </linearGradient>
              </defs>
            </svg>
          </span>
        </h1>

        <p className="lead">
          They are comfortable using sophisticated technologies that connect them with peers and
          information 24/7. While they engage deeply with technology, they also value genuine human
          connections.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <a
            href="#"
            className="inline-flex items-center px-7 py-3 bg-primary text-white text-sm font-semibold rounded-lg hover:bg-primary-dark transition-colors shadow-sm"
          >
            Get Started
          </a>
          <a
            href="#"
            className="inline-flex items-center px-7 py-3 bg-white text-primary text-sm font-semibold rounded-lg border border-border hover:border-primary hover:bg-bg-blue-1 transition-colors"
          >
            Learn More
          </a>
        </div>
      </div>

      <div className="relative max-w-5xl mx-auto mt-16 px-4 sm:px-6 lg:px-8 pb-8">
        <div className="relative">
          <img
            src="/banner-home-1.jpeg"
            alt="Dashboard analytics"
            className="w-full rounded-2xl shadow-xl"
          />

          <img
            src="/banner-home-2.png"
            alt="Analytics card"
            className="absolute top-[8%] -left-[5%] w-[35%] md:w-[30%] animate-shakeY drop-shadow-lg"
          />

          <img
            src="/banner-home-3.png"
            alt="Spending card"
            className="absolute bottom-[5%] -right-[5%] w-[35%] md:w-[30%] animate-shakeY drop-shadow-lg"
            style={{ animationDelay: "1s" }}
          />
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center border-t border-border mt-10">
        <p className="text-content font-medium text-lg mb-8">
          Trusted by 10,000+ companies around the world
        </p>
        <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 opacity-80 grayscale hover:grayscale-0 transition-all duration-300">
          <img src="/assets/brand-d-1.png" alt="Company 1" className="h-5 md:h-6 object-contain" />
          <img src="/assets/brand-d-2.png" alt="Company 2" className="h-5 md:h-6 object-contain" />
          <img src="/assets/brand-d-3.png" alt="Company 3" className="h-5 md:h-6 object-contain" />
          <img src="/assets/brand-d-4.png" alt="Company 4" className="h-5 md:h-6 object-contain" />
          <img src="/assets/brand-d-5.png" alt="Company 5" className="h-5 md:h-6 object-contain" />
        </div>
      </div>
    </section>
  );
}

export default Hero;
