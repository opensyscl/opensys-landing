import React from "react";

function Footer() {
  return (
    <footer className="bg-white pt-20 pb-10 border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col lg:flex-row items-center justify-between gap-8 mb-20">
            <div className="lg:w-1/2">
                <h3 className="text-2xl font-bold text-heading mb-2">Subscribe to our newsletter</h3>
                <p className="text-content">Join the 5000+ people that uses Softnio products</p>
            </div>
            
            <div className="lg:w-1/2 w-full">
                <form className="flex flex-col sm:flex-row gap-4 w-full max-w-lg ml-auto">
                    <input 
                        type="email" 
                        placeholder="Your email address" 
                        required 
                        className="grow px-6 py-4 rounded-lg border border-border focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors text-heading"
                    />
                    <button 
                        type="submit" 
                        className="px-8 py-4 bg-primary text-white font-semibold rounded-lg hover:bg-primary-dark transition-colors whitespace-nowrap"
                    >
                        Subscribe
                    </button>
                </form>
            </div>
        </div>

        <div className="w-full h-px bg-border mb-20"></div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
            
            <div>
                <a href="#" className="inline-block mb-6">
                    <img src="/assets/logo-1.png" alt="NioLand Logo" className="h-8" />
                </a>
                <p className="text-content mb-8 text-sm leading-relaxed">
                    Streamline your business operations with our powerful suite of solutions. Boost productivity and drive growth with NioLand.
                </p>
                
                <div className="flex gap-4">
                    <a href="#" className="w-10 h-10 rounded-full flex items-center justify-center bg-[#EDF2FA] text-primary hover:bg-primary hover:text-white transition-colors">
                        <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12C2 17.52 6.48 22 12 22C17.52 22 22 17.52 22 12C22 6.48 17.52 2 12 2ZM15 11H13V18H10V11H9V8H10V6.5C10 4.84 11.34 3.5 13 3.5H16V6.5H14C13.45 6.5 13 6.95 13 7.5V8H16L15 11Z"/></svg>
                    </a>
                    <a href="#" className="w-10 h-10 rounded-full flex items-center justify-center bg-[#EDF2FA] text-primary hover:bg-primary hover:text-white transition-colors">
                        <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24"><path d="M22.46 6C21.69 6.35 20.86 6.58 20 6.69C20.88 6.16 21.56 5.32 21.88 4.31C21.05 4.81 20.13 5.16 19.16 5.36C18.37 4.5 17.26 4 16 4C13.65 4 11.73 5.92 11.73 8.29C11.73 8.63 11.77 8.96 11.84 9.27C8.28 9.09 5.11 7.38 3 4.79C2.63 5.42 2.42 6.16 2.42 6.94C2.42 8.43 3.17 9.75 4.33 10.5C3.62 10.5 2.96 10.3 2.38 10C2.38 10 2.38 10.02 2.38 10.04C2.38 12.14 3.86 13.88 5.82 14.28C5.46 14.38 5.08 14.43 4.69 14.43C4.41 14.43 4.14 14.4 3.88 14.35C4.42 16.07 6.02 17.33 7.91 17.36C6.44 18.52 4.58 19.2 2.55 19.2C2.19 19.2 1.84 19.18 1.49 19.14C3.4 20.36 5.66 21 8.1 21C16.03 21 20.37 14.43 20.37 8.74C20.37 8.55 20.36 8.36 20.35 8.18C21.19 7.57 21.92 6.84 22.46 6Z"/></svg>
                    </a>
                    <a href="#" className="w-10 h-10 rounded-full flex items-center justify-center bg-[#EDF2FA] text-primary hover:bg-primary hover:text-white transition-colors">
                         <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12C2 17.52 6.48 22 12 22C17.52 22 22 17.52 22 12C22 6.48 17.52 2 12 2ZM16 11H12V14H16V11Z"/></svg>
                    </a>
                    <a href="#" className="w-10 h-10 rounded-full flex items-center justify-center bg-[#EDF2FA] text-primary hover:bg-primary hover:text-white transition-colors">
                        <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24"><path d="M7.8 2H16.2C19.4 2 22 4.6 22 7.8V16.2C22 19.4 19.4 22 16.2 22H7.8C4.6 22 2 19.4 2 16.2V7.8C2 4.6 4.6 2 7.8 2ZM7.6 4C5.6 4 4 5.6 4 7.6V16.4C4 18.4 5.6 20 7.6 20H16.4C18.4 20 20 18.4 20 16.4V7.6C20 5.6 18.4 4 16.4 4H7.6ZM12 7.2C14.6 7.2 16.8 9.4 16.8 12C16.8 14.6 14.6 16.8 12 16.8C9.4 16.8 7.2 14.6 7.2 12C7.2 9.4 9.4 7.2 12 7.2ZM12 8.8C10.2 8.8 8.8 10.2 8.8 12C8.8 13.8 10.2 15.2 12 15.2C13.8 15.2 15.2 13.8 15.2 12C15.2 10.2 13.8 8.8 12 8.8ZM16.5 6C16.9 6 17.3 6.3 17.3 6.8C17.3 7.2 16.9 7.5 16.5 7.5C16.1 7.5 15.8 7.2 15.8 6.8C15.8 6.3 16.1 6 16.5 6Z"/></svg>
                    </a>
                </div>
            </div>

            <div>
                <h4 className="font-bold text-heading text-lg mb-6">Utility Page</h4>
                <ul className="space-y-4">
                    <li><a href="#" className="text-content hover:text-primary transition-colors">Sign Up</a></li>
                    <li><a href="#" className="text-content hover:text-primary transition-colors">My Account</a></li>
                    <li><a href="#" className="text-content hover:text-primary transition-colors">Reset Password</a></li>
                    <li><a href="#" className="text-content hover:text-primary transition-colors">404 Not Found</a></li>
                    <li><a href="#" className="text-content hover:text-primary transition-colors">Login</a></li>
                </ul>
            </div>

            <div>
                <div className="grid grid-cols-2 gap-8">
                    <div>
                        <h4 className="font-bold text-heading text-lg mb-6">Pages</h4>
                        <ul className="space-y-4">
                            <li><a href="#" className="text-content hover:text-primary transition-colors">Features</a></li>
                            <li><a href="#" className="text-content hover:text-primary transition-colors">Help Center</a></li>
                            <li><a href="#" className="text-content hover:text-primary transition-colors">Blog Post</a></li>
                            <li><a href="#" className="text-content hover:text-primary transition-colors">Careers</a></li>
                            <li><a href="#" className="text-content hover:text-primary transition-colors">Pricing</a></li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-bold text-heading text-lg mb-6 opacity-0 hidden sm:block">Pages (Hidden Header)</h4>
                        <ul className="space-y-4 mt-0 sm:-mt-12">
                            <li><a href="#" className="text-content hover:text-primary transition-colors">About</a></li>
                            <li><a href="#" className="text-content hover:text-primary transition-colors">Blog</a></li>
                            <li><a href="#" className="text-content hover:text-primary transition-colors">Customer Reviews</a></li>
                            <li><a href="#" className="text-content hover:text-primary transition-colors">Contact</a></li>
                        </ul>
                    </div>
                </div>
            </div>

            <div>
                <h4 className="font-bold text-heading text-lg mb-6">Other Pages</h4>
                <ul className="space-y-4">
                    <li><a href="#" className="text-content hover:text-primary transition-colors">Business Expense Tracker</a></li>
                    <li><a href="#" className="text-content hover:text-primary transition-colors">Business Expense</a></li>
                    <li><a href="#" className="text-content hover:text-primary transition-colors">Business Management</a></li>
                    <li><a href="#" className="text-content hover:text-primary transition-colors">Language Learning</a></li>
                </ul>
            </div>
        </div>

        <div className="border-t border-border pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-content">
            <p>
                © 2014 - 2023 <a href="#" className="text-primary hover:underline">Steelthemes</a>. All Rights Reserved.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6">
                <a href="#" className="hover:text-primary transition-colors">All Rights</a>
                <a href="#" className="hover:text-primary transition-colors">Terms & Conditions</a>
                <a href="#" className="hover:text-primary transition-colors">Privacy Policy</a>
            </div>
        </div>

      </div>
    </footer>
  );
}

export default Footer;
