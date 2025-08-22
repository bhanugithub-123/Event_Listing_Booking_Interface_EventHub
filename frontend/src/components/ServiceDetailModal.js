import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from './ui/dialog';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Card, CardContent } from './ui/card';
import { Calendar } from './ui/calendar';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from './ui/carousel';
import { Star, MapPin, DollarSign, Calendar as CalendarIcon, Users, CheckCircle, ChevronLeft, ChevronRight } from 'lucide-react';
import { useEvent } from '../context/EventContext';
import { mockReviews } from '../mock';

const ServiceDetailModal = ({ open, onClose }) => {
  const { selectedService, setBookingStep, updateBookingData } = useEvent();
  const [selectedDate, setSelectedDate] = useState(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [currentReviewPage, setCurrentReviewPage] = useState(0);
  
  if (!selectedService) return null;

  const reviews = mockReviews[selectedService.id] || [];
  const reviewsPerPage = 3;
  const totalReviewPages = Math.ceil(reviews.length / reviewsPerPage);
  const currentReviews = reviews.slice(
    currentReviewPage * reviewsPerPage,
    (currentReviewPage + 1) * reviewsPerPage
  );

  const handleBookNow = () => {
    if (selectedDate) {
      updateBookingData({ selectedDate });
    }
    setBookingStep(1);
    onClose();
  };

  const getPriceDisplay = () => {
    if (selectedService.category === 'Catering') {
      return `$${selectedService.price} per person`;
    }
    return `$${selectedService.price}`;
  };

  const nextImage = () => {
    setCurrentImageIndex((prev) => 
      prev === selectedService.images.length - 1 ? 0 : prev + 1
    );
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => 
      prev === 0 ? selectedService.images.length - 1 : prev - 1
    );
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <div className="flex items-start justify-between">
            <div>
              <DialogTitle className="text-2xl mb-2">{selectedService.name}</DialogTitle>
              <DialogDescription className="text-base">
                {selectedService.description}
              </DialogDescription>
            </div>
            <div className="flex gap-2 shrink-0">
              <Badge variant={selectedService.availability === 'Available' ? 'default' : 'secondary'}>
                {selectedService.availability}
              </Badge>
              <Badge variant="outline">{selectedService.category}</Badge>
            </div>
          </div>
        </DialogHeader>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
          {/* Left Column - Images and Details */}
          <div className="space-y-6">
            {/* Image Gallery */}
            <div className="relative">
              <div className="relative h-64 rounded-lg overflow-hidden">
                <img
                  src={selectedService.images[currentImageIndex]}
                  alt={`${selectedService.name} - Image ${currentImageIndex + 1}`}
                  className="w-full h-full object-cover"
                />
                <Button
                  variant="outline"
                  size="sm"
                  className="absolute left-2 top-1/2 transform -translate-y-1/2 bg-white/90 hover:bg-white"
                  onClick={prevImage}
                >
                  <ChevronLeft className="w-4 h-4" />
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-white/90 hover:bg-white"
                  onClick={nextImage}
                >
                  <ChevronRight className="w-4 h-4" />
                </Button>
                <div className="absolute bottom-2 right-2 bg-black/50 text-white text-sm px-2 py-1 rounded">
                  {currentImageIndex + 1} / {selectedService.images.length}
                </div>
              </div>
              <div className="flex gap-2 mt-2 overflow-x-auto">
                {selectedService.images.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentImageIndex(index)}
                    className={`shrink-0 w-16 h-16 rounded border-2 overflow-hidden ${
                      index === currentImageIndex ? 'border-blue-500' : 'border-gray-200'
                    }`}
                  >
                    <img src={image} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            </div>

            {/* Service Details */}
            <Card>
              <CardContent className="p-4 space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-1">
                    <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    <span className="font-medium">{selectedService.rating}</span>
                    <span className="text-gray-500">({selectedService.reviewCount} reviews)</span>
                  </div>
                  <div className="flex items-center space-x-1 text-gray-600">
                    <MapPin className="w-4 h-4" />
                    <span>{selectedService.location}</span>
                  </div>
                </div>

                <div className="flex items-center space-x-2">
                  <DollarSign className="w-5 h-5 text-green-600" />
                  <span className="text-xl font-bold text-green-600">{getPriceDisplay()}</span>
                </div>

                <div>
                  <h4 className="font-semibold mb-2">Included Features</h4>
                  <div className="grid grid-cols-2 gap-2">
                    {selectedService.features.map((feature, index) => (
                      <div key={index} className="flex items-center space-x-2">
                        <CheckCircle className="w-4 h-4 text-green-500" />
                        <span className="text-sm">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Reviews Section */}
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center justify-between mb-4">
                  <h4 className="font-semibold">Customer Reviews</h4>
                  {totalReviewPages > 1 && (
                    <div className="flex items-center space-x-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setCurrentReviewPage(Math.max(0, currentReviewPage - 1))}
                        disabled={currentReviewPage === 0}
                      >
                        <ChevronLeft className="w-4 h-4" />
                      </Button>
                      <span className="text-sm text-gray-600">
                        {currentReviewPage + 1} of {totalReviewPages}
                      </span>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setCurrentReviewPage(Math.min(totalReviewPages - 1, currentReviewPage + 1))}
                        disabled={currentReviewPage === totalReviewPages - 1}
                      >
                        <ChevronRight className="w-4 h-4" />
                      </Button>
                    </div>
                  )}
                </div>
                <div className="space-y-3">
                  {currentReviews.map((review) => (
                    <div key={review.id} className="border-b pb-3 last:border-b-0">
                      <div className="flex items-center justify-between mb-1">
                        <span className="font-medium">{review.name}</span>
                        <div className="flex items-center space-x-1">
                          {Array.from({ length: review.rating }).map((_, i) => (
                            <Star key={i} className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                          ))}
                        </div>
                      </div>
                      <p className="text-sm text-gray-600 mb-1">{review.comment}</p>
                      <span className="text-xs text-gray-400">{review.date}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Right Column - Calendar and Booking */}
          <div className="space-y-6">
            <Card>
              <CardContent className="p-4">
                <h4 className="font-semibold mb-4 flex items-center gap-2">
                  <CalendarIcon className="w-4 h-4" />
                  Select Date
                </h4>
                <Calendar
                  mode="single"
                  selected={selectedDate}
                  onSelect={setSelectedDate}
                  disabled={(date) => {
                    const dateStr = date.toISOString().split('T')[0];
                    return !selectedService.availableDates.includes(dateStr) || date < new Date();
                  }}
                  className="rounded-md border"
                />
                <div className="mt-4">
                  <p className="text-sm text-gray-600 mb-2">Available dates:</p>
                  <div className="flex flex-wrap gap-1">
                    {selectedService.availableDates.slice(0, 5).map((date) => (
                      <Badge key={date} variant="outline" className="text-xs">
                        {new Date(date).toLocaleDateString()}
                      </Badge>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="sticky top-4">
              <Button
                onClick={handleBookNow}
                className="w-full h-12 text-lg font-semibold hover:bg-blue-600 transition-colors"
                disabled={selectedService.availability !== 'Available'}
              >
                {selectedService.availability === 'Available' ? 'Book Now' : 'Currently Unavailable'}
              </Button>
              {selectedDate && (
                <p className="text-sm text-center mt-2 text-gray-600">
                  Selected: {selectedDate.toLocaleDateString()}
                </p>
              )}
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default ServiceDetailModal;