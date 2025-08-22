import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from './ui/dialog';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Label } from './ui/label';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Calendar } from './ui/calendar';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { Calendar as CalendarIcon, Users, User, Mail, Phone, CheckCircle, ArrowLeft, ArrowRight } from 'lucide-react';
import { useEvent } from '../context/EventContext';
import { useToast } from '../hooks/use-toast';

const BookingFlow = ({ open, onClose }) => {
  const { 
    selectedService, 
    currentBookingStep, 
    bookingData, 
    setBookingStep, 
    updateBookingData,
    resetBooking 
  } = useEvent();
  const { toast } = useToast();
  
  const [errors, setErrors] = useState({});

  if (!selectedService) return null;

  const steps = [
    { number: 1, title: 'Date & Time', icon: CalendarIcon },
    { number: 2, title: 'Event Details', icon: Users },
    { number: 3, title: 'Contact Info', icon: User },
    { number: 4, title: 'Confirmation', icon: CheckCircle }
  ];

  const timeSlots = [
    '9:00 AM', '10:00 AM', '11:00 AM', '12:00 PM',
    '1:00 PM', '2:00 PM', '3:00 PM', '4:00 PM',
    '5:00 PM', '6:00 PM', '7:00 PM', '8:00 PM'
  ];

  const validateStep = (step) => {
    const newErrors = {};

    switch (step) {
      case 1:
        if (!bookingData.selectedDate) newErrors.date = 'Please select a date';
        if (!bookingData.selectedTime) newErrors.time = 'Please select a time';
        break;
      case 2:
        if (bookingData.guestCount < 1) newErrors.guestCount = 'Guest count must be at least 1';
        break;
      case 3:
        if (!bookingData.contactInfo.name) newErrors.name = 'Name is required';
        if (!bookingData.contactInfo.email) newErrors.email = 'Email is required';
        if (!/\S+@\S+\.\S+/.test(bookingData.contactInfo.email)) newErrors.email = 'Email is invalid';
        if (!bookingData.contactInfo.phone) newErrors.phone = 'Phone is required';
        break;
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validateStep(currentBookingStep)) {
      setBookingStep(currentBookingStep + 1);
    }
  };

  const handleBack = () => {
    setBookingStep(currentBookingStep - 1);
  };

  const handleSubmit = () => {
    // Mock booking submission
    toast({
      title: "Booking Confirmed!",
      description: "Your booking request has been submitted successfully.",
    });
    resetBooking();
    onClose();
  };

  const handleClose = () => {
    resetBooking();
    onClose();
  };

  const calculateTotal = () => {
    if (selectedService.category === 'Catering') {
      return selectedService.price * bookingData.guestCount;
    }
    return selectedService.price;
  };

  const renderStepContent = () => {
    switch (currentBookingStep) {
      case 1:
        return (
          <div className="space-y-6">
            <div>
              <Label className="text-base font-medium mb-3 block">Select Date</Label>
              <Calendar
                mode="single"
                selected={bookingData.selectedDate}
                onSelect={(date) => updateBookingData({ selectedDate: date })}
                disabled={(date) => {
                  const dateStr = date?.toISOString().split('T')[0];
                  return !selectedService.availableDates.includes(dateStr) || date < new Date();
                }}
                className="rounded-md border"
              />
              {errors.date && <p className="text-red-500 text-sm mt-1">{errors.date}</p>}
            </div>
            
            <div>
              <Label className="text-base font-medium mb-3 block">Select Time</Label>
              <div className="grid grid-cols-3 gap-2">
                {timeSlots.map((time) => (
                  <Button
                    key={time}
                    variant={bookingData.selectedTime === time ? 'default' : 'outline'}
                    onClick={() => updateBookingData({ selectedTime: time })}
                    className="h-10"
                  >
                    {time}
                  </Button>
                ))}
              </div>
              {errors.time && <p className="text-red-500 text-sm mt-1">{errors.time}</p>}
            </div>
          </div>
        );

      case 2:
        return (
          <div className="space-y-6">
            <div>
              <Label htmlFor="guestCount" className="text-base font-medium">Number of Guests</Label>
              <div className="flex items-center space-x-2 mt-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => updateBookingData({ guestCount: Math.max(1, bookingData.guestCount - 1) })}
                >
                  -
                </Button>
                <Input
                  id="guestCount"
                  type="number"
                  value={bookingData.guestCount}
                  onChange={(e) => updateBookingData({ guestCount: parseInt(e.target.value) || 1 })}
                  className="w-20 text-center"
                  min="1"
                />
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => updateBookingData({ guestCount: bookingData.guestCount + 1 })}
                >
                  +
                </Button>
              </div>
              {errors.guestCount && <p className="text-red-500 text-sm mt-1">{errors.guestCount}</p>}
            </div>

            <div>
              <Label htmlFor="requirements" className="text-base font-medium">Special Requirements</Label>
              <Textarea
                id="requirements"
                placeholder="Any special requirements, dietary restrictions, or additional notes..."
                value={bookingData.requirements}
                onChange={(e) => updateBookingData({ requirements: e.target.value })}
                className="mt-2"
                rows={4}
              />
            </div>
          </div>
        );

      case 3:
        return (
          <div className="space-y-4">
            <div>
              <Label htmlFor="name" className="text-base font-medium">Full Name</Label>
              <Input
                id="name"
                value={bookingData.contactInfo.name}
                onChange={(e) => updateBookingData({ 
                  contactInfo: { ...bookingData.contactInfo, name: e.target.value }
                })}
                className="mt-2"
              />
              {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
            </div>

            <div>
              <Label htmlFor="email" className="text-base font-medium">Email Address</Label>
              <Input
                id="email"
                type="email"
                value={bookingData.contactInfo.email}
                onChange={(e) => updateBookingData({ 
                  contactInfo: { ...bookingData.contactInfo, email: e.target.value }
                })}
                className="mt-2"
              />
              {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
            </div>

            <div>
              <Label htmlFor="phone" className="text-base font-medium">Phone Number</Label>
              <Input
                id="phone"
                type="tel"
                value={bookingData.contactInfo.phone}
                onChange={(e) => updateBookingData({ 
                  contactInfo: { ...bookingData.contactInfo, phone: e.target.value }
                })}
                className="mt-2"
              />
              {errors.phone && <p className="text-red-500 text-sm mt-1">{errors.phone}</p>}
            </div>
          </div>
        );

      case 4:
        return (
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-green-500" />
                  Booking Summary
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h4 className="font-medium">{selectedService.name}</h4>
                  <p className="text-sm text-gray-600">{selectedService.category}</p>
                </div>
                
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-gray-600">Date:</span>
                    <p className="font-medium">{bookingData.selectedDate?.toLocaleDateString()}</p>
                  </div>
                  <div>
                    <span className="text-gray-600">Time:</span>
                    <p className="font-medium">{bookingData.selectedTime}</p>
                  </div>
                  <div>
                    <span className="text-gray-600">Guests:</span>
                    <p className="font-medium">{bookingData.guestCount}</p>
                  </div>
                  <div>
                    <span className="text-gray-600">Total:</span>
                    <p className="font-medium text-green-600">${calculateTotal()}</p>
                  </div>
                </div>

                <div>
                  <span className="text-gray-600">Contact:</span>
                  <p className="font-medium">{bookingData.contactInfo.name}</p>
                  <p className="text-sm text-gray-600">{bookingData.contactInfo.email}</p>
                  <p className="text-sm text-gray-600">{bookingData.contactInfo.phone}</p>
                </div>

                {bookingData.requirements && (
                  <div>
                    <span className="text-gray-600">Special Requirements:</span>
                    <p className="text-sm mt-1">{bookingData.requirements}</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl">Book {selectedService.name}</DialogTitle>
        </DialogHeader>

        {/* Progress Steps */}
        <div className="space-y-4">
          <Progress value={(currentBookingStep / 4) * 100} className="w-full" />
          <div className="flex justify-between">
            {steps.map((step) => {
              const Icon = step.icon;
              const isActive = currentBookingStep === step.number;
              const isCompleted = currentBookingStep > step.number;
              
              return (
                <div key={step.number} className="flex flex-col items-center">
                  <div className={`
                    w-10 h-10 rounded-full flex items-center justify-center border-2 transition-colors
                    ${isCompleted 
                      ? 'bg-green-500 border-green-500 text-white' 
                      : isActive 
                        ? 'border-blue-500 text-blue-500' 
                        : 'border-gray-300 text-gray-400'
                    }
                  `}>
                    {isCompleted ? (
                      <CheckCircle className="w-5 h-5" />
                    ) : (
                      <Icon className="w-5 h-5" />
                    )}
                  </div>
                  <span className={`text-xs mt-1 ${isActive ? 'text-blue-600' : 'text-gray-500'}`}>
                    {step.title}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Step Content */}
        <div className="py-6">
          {renderStepContent()}
        </div>

        {/* Navigation Buttons */}
        <div className="flex justify-between">
          <Button
            variant="outline"
            onClick={currentBookingStep === 1 ? handleClose : handleBack}
            className="flex items-center gap-2"
          >
            <ArrowLeft className="w-4 h-4" />
            {currentBookingStep === 1 ? 'Cancel' : 'Back'}
          </Button>

          <Button
            onClick={currentBookingStep === 4 ? handleSubmit : handleNext}
            className="flex items-center gap-2"
          >
            {currentBookingStep === 4 ? 'Confirm Booking' : 'Next'}
            {currentBookingStep < 4 && <ArrowRight className="w-4 h-4" />}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default BookingFlow;