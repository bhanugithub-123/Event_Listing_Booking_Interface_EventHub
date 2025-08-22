import React, { useState } from 'react';
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { EventProvider, useEvent } from './context/EventContext';
import { Toaster } from './components/ui/toaster';
import ServiceList from './components/ServiceList';
import ServiceDetailModal from './components/ServiceDetailModal';
import BookingFlow from './components/BookingFlow';
import { Calendar, Search, Star, MapPin } from 'lucide-react';
import "./App.css";

const Header = () => {
  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
              <Calendar className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-900">EventHub</h1>
              <p className="text-sm text-gray-600">Book Amazing Events</p>
            </div>
          </div>
          <nav className="hidden md:flex space-x-6">
            <a href="#" className="text-gray-600 hover:text-gray-900 transition-colors">Browse Services</a>
            <a href="#" className="text-gray-600 hover:text-gray-900 transition-colors">How it Works</a>
            <a href="#" className="text-gray-600 hover:text-gray-900 transition-colors">Contact</a>
          </nav>
        </div>
      </div>
    </header>
  );
};

const Hero = () => {
  return (
    <section className="bg-gradient-to-br from-blue-50 to-indigo-100 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Find Perfect Event Services
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Discover and book amazing DJs, photographers, and caterers for your special events. 
            Easy booking, trusted providers, unforgettable experiences.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 max-w-md mx-auto">
            <div className="flex items-center gap-2 text-gray-600">
              <Search className="w-5 h-5" />
              <span>Browse & Filter</span>
            </div>
            <div className="flex items-center gap-2 text-gray-600">
              <Star className="w-5 h-5" />
              <span>Read Reviews</span>
            </div>
            <div className="flex items-center gap-2 text-gray-600">
              <Calendar className="w-5 h-5" />
              <span>Easy Booking</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Stats = () => {
  const stats = [
    { label: 'Services Available', value: '500+' },
    { label: 'Happy Customers', value: '10K+' },
    { label: 'Cities Covered', value: '25+' },
    { label: 'Average Rating', value: '4.8★' }
  ];

  return (
    <section className="py-12 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-2xl md:text-3xl font-bold text-blue-600 mb-2">
                {stat.value}
              </div>
              <div className="text-gray-600">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Home = () => {
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);
  const [isBookingFlowOpen, setIsBookingFlowOpen] = useState(false);

  return (
    <EventProvider>
      <div className="min-h-screen bg-gray-50">
        <Header />
        <Hero />
        <Stats />
        
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Featured Services</h2>
            <p className="text-gray-600">Discover top-rated event services in your area</p>
          </div>
          
          <ServiceList />
          
          <ServiceDetailModal 
            open={isDetailModalOpen} 
            onClose={() => setIsDetailModalOpen(false)} 
          />
          
          <BookingFlow 
            open={isBookingFlowOpen} 
            onClose={() => setIsBookingFlowOpen(false)} 
          />
        </main>
        
        <footer className="bg-gray-900 text-white py-12 mt-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              <div>
                <div className="flex items-center space-x-2 mb-4">
                  <Calendar className="w-6 h-6" />
                  <span className="text-xl font-bold">EventHub</span>
                </div>
                <p className="text-gray-400">Making event booking simple and enjoyable.</p>
              </div>
              <div>
                <h3 className="font-semibold mb-4">Services</h3>
                <ul className="space-y-2 text-gray-400">
                  <li>DJ Services</li>
                  <li>Photography</li>
                  <li>Catering</li>
                  <li>Event Planning</li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold mb-4">Support</h3>
                <ul className="space-y-2 text-gray-400">
                  <li>Help Center</li>
                  <li>Contact Us</li>
                  <li>Terms of Service</li>
                  <li>Privacy Policy</li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold mb-4">Contact</h3>
                <ul className="space-y-2 text-gray-400">
                  <li>hello@eventhub.com</li>
                  <li>1-800-EVENTHUB</li>
                  <li>Follow us on social</li>
                </ul>
              </div>
            </div>
            <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
              <p>&copy; 2025 EventHub. All rights reserved.</p>
            </div>
          </div>
        </footer>
      </div>
      
      {/* Global modals that listen to context state */}
      <ServiceDetailModalWrapper />
      <BookingFlowWrapper />
      <Toaster />
    </EventProvider>
  );
};

// Wrapper components to handle modal state from context
const ServiceDetailModalWrapper = () => {
  const { selectedService, setSelectedService } = useEvent();
  
  return (
    <ServiceDetailModal 
      open={!!selectedService} 
      onClose={() => setSelectedService(null)} 
    />
  );
};

const BookingFlowWrapper = () => {
  const { currentBookingStep, setBookingStep } = useEvent();
  
  return (
    <BookingFlow 
      open={currentBookingStep > 0} 
      onClose={() => setBookingStep(0)} 
    />
  );
};

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;