import React, { createContext, useContext, useReducer } from 'react';
import { mockServices } from '../mock';

const EventContext = createContext();

const eventReducer = (state, action) => {
  switch (action.type) {
    case 'SET_SERVICES':
      return { ...state, services: action.payload };
    case 'SET_FILTERED_SERVICES':
      return { ...state, filteredServices: action.payload };
    case 'SET_SELECTED_SERVICE':
      return { ...state, selectedService: action.payload };
    case 'SET_SEARCH_TERM':
      return { ...state, searchTerm: action.payload };
    case 'SET_FILTERS':
      return { ...state, filters: { ...state.filters, ...action.payload } };
    case 'SET_BOOKING_DATA':
      return { ...state, bookingData: { ...state.bookingData, ...action.payload } };
    case 'SET_BOOKING_STEP':
      return { ...state, currentBookingStep: action.payload };
    case 'RESET_BOOKING':
      return { 
        ...state, 
        bookingData: {
          selectedDate: null,
          selectedTime: '',
          guestCount: 1,
          requirements: '',
          contactInfo: {
            name: '',
            email: '',
            phone: ''
          }
        },
        currentBookingStep: 1
      };
    default:
      return state;
  }
};

const initialState = {
  services: mockServices,
  filteredServices: mockServices,
  selectedService: null,
  searchTerm: '',
  filters: {
    category: 'All',
    priceRange: [0, 2000],
    rating: 0,
    location: 'All'
  },
  bookingData: {
    selectedDate: null,
    selectedTime: '',
    guestCount: 1,
    requirements: '',
    contactInfo: {
      name: '',
      email: '',
      phone: ''
    }
  },
  currentBookingStep: 1,
  isLoading: false
};

export const EventProvider = ({ children }) => {
  const [state, dispatch] = useReducer(eventReducer, initialState);

  const setSelectedService = (service) => {
    dispatch({ type: 'SET_SELECTED_SERVICE', payload: service });
  };

  const updateFilters = (newFilters) => {
    dispatch({ type: 'SET_FILTERS', payload: newFilters });
  };

  const updateBookingData = (data) => {
    dispatch({ type: 'SET_BOOKING_DATA', payload: data });
  };

  const setBookingStep = (step) => {
    dispatch({ type: 'SET_BOOKING_STEP', payload: step });
  };

  const resetBooking = () => {
    dispatch({ type: 'RESET_BOOKING' });
  };

  const setSearchTerm = (term) => {
    dispatch({ type: 'SET_SEARCH_TERM', payload: term });
  };

  const filterServices = () => {
    let filtered = [...state.services];

    // Filter by search term
    if (state.searchTerm) {
      filtered = filtered.filter(service =>
        service.name.toLowerCase().includes(state.searchTerm.toLowerCase()) ||
        service.description.toLowerCase().includes(state.searchTerm.toLowerCase())
      );
    }

    // Filter by category
    if (state.filters.category !== 'All') {
      filtered = filtered.filter(service => service.category === state.filters.category);
    }

    // Filter by price range
    filtered = filtered.filter(service => 
      service.price >= state.filters.priceRange[0] && 
      service.price <= state.filters.priceRange[1]
    );

    // Filter by rating
    if (state.filters.rating > 0) {
      filtered = filtered.filter(service => service.rating >= state.filters.rating);
    }

    // Filter by location
    if (state.filters.location !== 'All') {
      filtered = filtered.filter(service => service.location === state.filters.location);
    }

    dispatch({ type: 'SET_FILTERED_SERVICES', payload: filtered });
  };

  const value = {
    ...state,
    setSelectedService,
    updateFilters,
    updateBookingData,
    setBookingStep,
    resetBooking,
    setSearchTerm,
    filterServices
  };

  return (
    <EventContext.Provider value={value}>
      {children}
    </EventContext.Provider>
  );
};

export const useEvent = () => {
  const context = useContext(EventContext);
  if (!context) {
    throw new Error('useEvent must be used within EventProvider');
  }
  return context;
};