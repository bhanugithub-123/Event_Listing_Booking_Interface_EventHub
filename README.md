# EventHub - Event Listing & Booking Interface

A modern, responsive web application for browsing and booking event services including DJs, photographers, and caterers. Built as a Frontend Developer Assignment showcasing advanced React.js skills and modern web development practices.

## Features

### Core Functionality
- Service Listing - Browse DJs, photographers, and caterers in a beautiful grid/list view
- Advanced Search & Filtering - Real-time search with debouncing, multiple filter options
- Service Detail Modal - Comprehensive service information with image gallery
- Multi-Step Booking Flow - Intuitive 4-step booking process with validation
- Responsive Design - Mobile-first approach, works perfectly on all devices
- Real-Time Updates - Dynamic filtering and sorting with instant feedback

### Advanced Features
- Professional UI/UX - Modern design using Shadcn UI components
- State Management - Global state with React Context API
- Dynamic Filtering - Filter by category, price range, rating, and location
- Interactive Elements - Hover effects, smooth transitions, micro-animations
- Form Validation - Real-time validation with user-friendly error messages
- Calendar Integration - Date picker with availability checking

## Tech Stack

### Frontend Technologies
- React.js 19.0.0 - Core framework with hooks and functional components
- React Router DOM 7.5.1 - Client-side routing and navigation
- React Context API - Global state management
- Tailwind CSS 3.4.17 - Utility-first CSS framework
- Shadcn/UI - Modern, accessible UI component library
- React Hook Form 7.56.2 - Performant forms with validation
- Zod 3.24.4 - TypeScript-first schema validation
- Lucide React 0.507.0 - Beautiful SVG icon library
- Axios 1.8.4 - HTTP client for API requests
- Date-fns 4.1.0 - Modern date utility library

### Development Tools
- Yarn - Package manager
- Create React App - Project setup and build tools
- Craco - Configuration override
- ESLint - Code linting and quality

## Project Structure

```
EventHub/
├── frontend/
│   ├── src/
│   │   ├── components/          # Reusable UI components
│   │   │   ├── ui/              # Shadcn UI components
│   │   │   ├── ServiceCard.js   # Individual service card component
│   │   │   ├── ServiceList.js   # Service listing with filters
│   │   │   ├── ServiceFilters.js # Advanced filtering system
│   │   │   ├── ServiceDetailModal.js # Service details and gallery
│   │   │   └── BookingFlow.js   # Multi-step booking process
│   │   ├── context/
│   │   │   └── EventContext.js  # Global state management
│   │   ├── hooks/
│   │   │   └── use-toast.js     # Toast notification hook
│   │   ├── mock.js              # Mock data for development
│   │   ├── App.js               # Main application component
│   │   └── index.css            # Global styles and Tailwind
│   ├── public/                  # Static assets
│   ├── package.json             # Dependencies and scripts
│   └── tailwind.config.js       # Tailwind configuration
├── backend/                     # Backend API template
└── README.md                    # Project documentation
```

## Setup Instructions

### Prerequisites
- Node.js (v16 or higher)
- Yarn package manager
- Git for version control

### Installation

1. Clone the repository
   ```bash
   git clone <your-repo-url>
   cd eventhub
   ```

2. Install dependencies
   ```bash
   cd frontend
   yarn install
   ```

3. Start development server
   ```bash
   yarn start
   ```

4. Open in browser
   ```
   http://localhost:3000
   ```

### Build for Production
```bash
cd frontend
yarn build
```

## Assignment Requirements Fulfilled

### Required Features
- Service Listing Page - Grid/list view with service cards showing name, price, rating, availability
- Filters & Search - Price range, rating, category, location filters with debounced search
- Service Detail Modal - Image gallery with carousel, reviews with pagination, availability calendar
- Multi-Step Booking Flow - 4 steps: Date/Time, Event Details, Contact Info, Confirmation
- Form Validation - Real-time validation with user feedback
- Responsive Design - Mobile-first approach with Tailwind CSS

### Technical Requirements
- React.js with Hooks - useState, useEffect, useContext, useReducer
- State Management - React Context API for global state
- Clean Architecture - Modular components with separation of concerns
- Mock API Calls - Simulated API interactions with loading states

### Bonus Features
- Animations & Transitions - Smooth hover effects and micro-interactions
- Accessibility - ARIA labels, keyboard navigation, focus management
- Professional Design - Modern UI using Shadcn components

## Application Functionality

### Service Listing
- Display 6 different services across 3 categories (DJ, Photography, Catering)
- Each service card shows professional images, ratings, pricing, and location
- Grid and list view options with sorting capabilities
- Real-time search with debounced input

### Filtering System
- Category filter (All, DJ, Photography, Catering)
- Price range slider (0-2000)
- Minimum rating filter (3+, 4+, 4.5+)
- Location filter by city
- Active filter display with individual removal options

### Service Details
- High-quality image gallery with carousel navigation
- Detailed service information and features
- Customer reviews with pagination
- Interactive calendar for date selection
- Availability checking and booking integration

### Booking Process
- Step 1: Date & Time Selection with interactive calendar and time slots
- Step 2: Event Details including guest count and special requirements
- Step 3: Contact Information with form validation
- Step 4: Booking Confirmation with summary and total calculation

## Design Principles

### User Experience
- Mobile-first responsive design
- Clean, intuitive interface
- Consistent spacing and typography
- Loading states and user feedback
- Error handling and validation messages

### Visual Design
- Professional color palette avoiding common defaults
- High-quality, relevant images for each service category
- Consistent component styling using Shadcn UI
- Proper contrast ratios for accessibility
- Smooth animations and micro-interactions

## Performance Optimizations

- Debounced search to prevent excessive filtering
- Optimized image loading with proper sizing
- Efficient React state management with useReducer
- Component structure ready for memoization
- Minimal re-renders through proper state organization

## Code Quality

### Architecture
- Functional components with React hooks
- Separation of concerns with context and components
- Reusable UI components
- Clean, readable code structure
- Consistent naming conventions

### Best Practices
- Modern ES6+ JavaScript features
- Proper error handling and user feedback
- Accessible UI components
- Responsive design patterns
- Form validation and user input handling

## Future Enhancements

- Backend API integration for real data
- User authentication and profiles
- Payment processing integration
- Real-time notifications
- Advanced search with geo-location
- Service provider dashboard
- Booking management system
- Reviews and ratings system

## Technology Choices

### React.js
Chosen for its component-based architecture, excellent ecosystem, and modern hooks API that enables clean, functional programming patterns.

### Tailwind CSS
Selected for rapid development, consistent design system, and excellent responsive design capabilities without writing custom CSS.

### Shadcn UI
Implemented for accessibility-first components, modern design patterns, and seamless integration with Tailwind CSS.

### Context API
Used for global state management as it's built into React, suitable for this application's complexity, and avoids additional dependencies.

This project demonstrates production-ready frontend development skills including modern React patterns, responsive design, state management, and professional UI/UX implementation suitable for real-world applications.
