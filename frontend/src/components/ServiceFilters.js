import React, { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Slider } from './ui/slider';
import { Badge } from './ui/badge';
import { Search, Filter, X, Star } from 'lucide-react';
import { useEvent } from '../context/EventContext';
import { categories, locations } from '../mock';

const ServiceFilters = () => {
  const { 
    searchTerm, 
    filters, 
    setSearchTerm, 
    updateFilters, 
    filterServices,
    filteredServices,
    services
  } = useEvent();
  
  const [localSearchTerm, setLocalSearchTerm] = useState(searchTerm);
  const [showFilters, setShowFilters] = useState(false);

  // Debounced search
  useEffect(() => {
    const timer = setTimeout(() => {
      setSearchTerm(localSearchTerm);
    }, 300);

    return () => clearTimeout(timer);
  }, [localSearchTerm, setSearchTerm]);

  // Apply filters when search term or filters change
  useEffect(() => {
    filterServices();
  }, [searchTerm, filters, filterServices]);

  const handleFilterChange = (key, value) => {
    updateFilters({ [key]: value });
  };

  const clearFilters = () => {
    updateFilters({
      category: 'All',
      priceRange: [0, 2000],
      rating: 0,
      location: 'All'
    });
    setLocalSearchTerm('');
  };

  const hasActiveFilters = () => {
    return filters.category !== 'All' ||
           filters.priceRange[0] !== 0 ||
           filters.priceRange[1] !== 2000 ||
           filters.rating !== 0 ||
           filters.location !== 'All' ||
           searchTerm !== '';
  };

  return (
    <div className="space-y-4">
      {/* Search Bar */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
        <Input
          placeholder="Search services, descriptions..."
          value={localSearchTerm}
          onChange={(e) => setLocalSearchTerm(e.target.value)}
          className="pl-10 pr-4"
        />
      </div>

      {/* Results Count */}
      <div className="flex items-center justify-between">
        <p className="text-sm text-gray-600">
          Showing {filteredServices.length} of {services.length} services
        </p>
        <Button
          variant="outline"
          size="sm"
          onClick={() => setShowFilters(!showFilters)}
          className="flex items-center gap-2"
        >
          <Filter className="w-4 h-4" />
          Filters
          {hasActiveFilters() && (
            <Badge variant="secondary" className="ml-1 text-xs">
              {[filters.category !== 'All' ? 1 : 0,
                filters.rating > 0 ? 1 : 0,
                filters.location !== 'All' ? 1 : 0,
                (filters.priceRange[0] !== 0 || filters.priceRange[1] !== 2000) ? 1 : 0
              ].reduce((a, b) => a + b, 0)}
            </Badge>
          )}
        </Button>
      </div>

      {/* Active Filters */}
      {hasActiveFilters() && (
        <div className="flex items-center gap-2 flex-wrap">
          <span className="text-sm text-gray-600">Active filters:</span>
          {filters.category !== 'All' && (
            <Badge variant="secondary" className="flex items-center gap-1">
              {filters.category}
              <X 
                className="w-3 h-3 cursor-pointer" 
                onClick={() => handleFilterChange('category', 'All')}
              />
            </Badge>
          )}
          {filters.rating > 0 && (
            <Badge variant="secondary" className="flex items-center gap-1">
              {filters.rating}+ <Star className="w-3 h-3" />
              <X 
                className="w-3 h-3 cursor-pointer" 
                onClick={() => handleFilterChange('rating', 0)}
              />
            </Badge>
          )}
          {filters.location !== 'All' && (
            <Badge variant="secondary" className="flex items-center gap-1">
              {filters.location}
              <X 
                className="w-3 h-3 cursor-pointer" 
                onClick={() => handleFilterChange('location', 'All')}
              />
            </Badge>
          )}
          {(filters.priceRange[0] !== 0 || filters.priceRange[1] !== 2000) && (
            <Badge variant="secondary" className="flex items-center gap-1">
              ${filters.priceRange[0]} - ${filters.priceRange[1]}
              <X 
                className="w-3 h-3 cursor-pointer" 
                onClick={() => handleFilterChange('priceRange', [0, 2000])}
              />
            </Badge>
          )}
          <Button variant="ghost" size="sm" onClick={clearFilters}>
            Clear all
          </Button>
        </div>
      )}

      {/* Filter Panel */}
      {showFilters && (
        <Card>
          <CardHeader>
            <CardTitle className="text-lg flex items-center justify-between">
              Filters
              <Button variant="ghost" size="sm" onClick={() => setShowFilters(false)}>
                <X className="w-4 h-4" />
              </Button>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Category Filter */}
            <div>
              <label className="text-sm font-medium mb-2 block">Category</label>
              <Select value={filters.category} onValueChange={(value) => handleFilterChange('category', value)}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {categories.map(category => (
                    <SelectItem key={category} value={category}>{category}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Location Filter */}
            <div>
              <label className="text-sm font-medium mb-2 block">Location</label>
              <Select value={filters.location} onValueChange={(value) => handleFilterChange('location', value)}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="All">All Locations</SelectItem>
                  {locations.map(location => (
                    <SelectItem key={location} value={location}>{location}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Price Range Filter */}
            <div>
              <label className="text-sm font-medium mb-2 block">
                Price Range: ${filters.priceRange[0]} - ${filters.priceRange[1]}
              </label>
              <Slider
                value={filters.priceRange}
                onValueChange={(value) => handleFilterChange('priceRange', value)}
                max={2000}
                min={0}
                step={50}
                className="w-full"
              />
            </div>

            {/* Rating Filter */}
            <div>
              <label className="text-sm font-medium mb-2 block">Minimum Rating</label>
              <div className="flex gap-2">
                {[0, 3, 4, 4.5].map(rating => (
                  <Button
                    key={rating}
                    variant={filters.rating === rating ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => handleFilterChange('rating', rating)}
                    className="flex items-center gap-1"
                  >
                    {rating === 0 ? 'All' : `${rating}+`}
                    {rating > 0 && <Star className="w-3 h-3" />}
                  </Button>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default ServiceFilters;