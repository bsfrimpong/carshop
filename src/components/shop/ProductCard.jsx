import React from 'react';
import { Link } from 'react-router-dom';
import { Eye, Calendar, Gauge, Fuel, MapPin, Car } from 'lucide-react';

const CarCard = ({ car }) => {
  // Check if car is available
  const isAvailable = car.availability === 'Available';
  
  const handleRequestPurchase = (e) => {
    e.preventDefault();
    e.stopPropagation();
    
    if (!isAvailable) {
      return;
    }
    
    // Navigate to purchase request page for this specific car
    window.location.href = `/purchase-request/${car.id}`;
  };

  return (
    <div className="bg-black border border-gray-700 rounded-lg shadow-2xl overflow-hidden hover:border-white transition-all duration-300 group">
      <Link to={`/car/${car.id}`} className="block relative">
        <div className="aspect-w-3 aspect-h-2">
          <img
            src={car.imageUrl || "/api/placeholder/400/300"}
            alt={`${car.year} ${car.make} ${car.model}`}
            className="object-cover w-full h-48 group-hover:scale-105 transition-transform duration-300"
          />
        </div>
        
        {/* Availability Badge */}
        <div className={`absolute top-2 right-2 text-xs font-bold px-2 py-1 rounded ${
          car.availability === 'Available' 
            ? 'bg-white text-black' 
            : car.availability === 'Sold'
            ? 'bg-gray-600 text-white'
            : car.availability === 'Reserved'
            ? 'bg-gray-400 text-black'
            : 'bg-gray-500 text-white'
        }`}>
          {car.availability}
        </div>
        
        {/* Condition Badge */}
        <div className="absolute top-2 left-2 bg-gray-800 text-white text-xs font-bold px-2 py-1 rounded border border-gray-600">
          {car.condition}
        </div>
        
        {/* New Badge */}
        {car.isNew && (
          <div className="absolute top-10 left-2 bg-white text-black text-xs font-bold px-2 py-1 rounded">
            New
          </div>
        )}
      </Link>
      
      <div className="p-4">
        <Link to={`/car/${car.id}`} className="block">
          <h3 className="text-lg font-semibold text-white mb-1 hover:text-gray-300 transition-colors">
            {car.year} {car.make} {car.model}
          </h3>
        </Link>
        
        {/* Car Details */}
        <div className="flex items-center text-sm text-gray-400 mb-2 space-x-3">
          <div className="flex items-center">
            <Calendar className="h-3 w-3 mr-1" />
            <span>{car.year}</span>
          </div>
          <div className="flex items-center">
            <Gauge className="h-3 w-3 mr-1" />
            <span>{car.mileage?.toLocaleString()} mi</span>
          </div>
          <div className="flex items-center">
            <Fuel className="h-3 w-3 mr-1" />
            <span>{car.fuelType}</span>
          </div>
        </div>
        
        <p className="text-gray-300 text-sm mb-3 line-clamp-2 h-10">
          {car.description}
        </p>
        
        {/* Location */}
        <div className="flex items-center text-sm text-gray-400 mb-3">
          <MapPin className="h-3 w-3 mr-1" />
          <span>{car.location}</span>
        </div>
        
        {/* Price and Actions */}
        <div className="flex items-center justify-between mt-4">
          <div className="flex flex-col">
            <div className="flex items-center">
              <span className="text-xl font-bold text-white">
                ${car.price?.toLocaleString()}
              </span>
              {car.oldPrice && (
                <span className="text-sm text-gray-500 line-through ml-2">
                  ${car.oldPrice?.toLocaleString()}
                </span>
              )}
            </div>
            {car.oldPrice && (
              <span className="text-xs text-white font-medium">
                Save ${(car.oldPrice - car.price)?.toLocaleString()}
              </span>
            )}
          </div>
          
          <div className="flex space-x-2">
            <Link
              to={`/car/${car.id}`}
              className="p-2 rounded-full bg-gray-800 text-white hover:bg-white hover:text-black transition-all border border-gray-600 hover:border-gray-300"
              title="View details"
            >
              <Eye className="h-5 w-5" />
            </Link>
            <button
              onClick={handleRequestPurchase}
              disabled={!isAvailable}
              className={`px-3 py-2 rounded-md text-sm font-medium transition-all border-2 ${
                isAvailable
                  ? 'bg-white text-black border-white hover:bg-black hover:text-white'
                  : 'bg-gray-700 text-gray-400 border-gray-600 cursor-not-allowed'
              }`}
              title={isAvailable ? 'Request to purchase' : `Not available - ${car.availability}`}
            >
              {isAvailable ? 'Request Purchase' : car.availability}
            </button>
          </div>
        </div>
        
        {/* Additional Car Info */}
        <div className="mt-3 pt-3 border-t border-gray-700">
          <div className="flex justify-between items-center text-xs text-gray-400">
            <span className="flex items-center">
              <Car className="h-3 w-3 mr-1" />
              {car.transmission} • {car.drivetrain}
            </span>
            <span className="text-white">{car.category?.charAt(0).toUpperCase() + car.category?.slice(1)}</span>
          </div>
          
          {/* Features Preview */}
          {car.features && car.features.length > 0 && (
            <div className="mt-2">
              <div className="flex flex-wrap gap-1">
                {car.features.slice(0, 3).map((feature, index) => (
                  <span
                    key={index}
                    className="inline-block bg-gray-800 text-gray-300 text-xs px-2 py-1 rounded border border-gray-600"
                  >
                    {feature}
                  </span>
                ))}
                {car.features.length > 3 && (
                  <span className="inline-block bg-white text-black text-xs px-2 py-1 rounded">
                    +{car.features.length - 3} more
                  </span>
                )}
              </div>
            </div>
          )}
        </div>
        
        {/* MPG Information */}
        {car.mpg && (
          <div className="mt-2 text-xs text-gray-300 text-center bg-gray-800 py-1 rounded border border-gray-700">
            {car.mpg} MPG
          </div>
        )}
      </div>
    </div>
  );
};

export default CarCard;