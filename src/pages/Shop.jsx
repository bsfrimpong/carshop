import React, { useState, useEffect } from 'react';
import { getAllCars } from '../services/Products';
import CarCard from '../components/shop/ProductCard';
import { Search, Filter, ArrowUp, ArrowDown, Car, Calendar, Gauge, ExternalLink } from 'lucide-react';

const Cars = () => {
  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [makeFilter, setMakeFilter] = useState('all');
  const [priceRange, setPriceRange] = useState({ min: '', max: '' });
  const [yearRange, setYearRange] = useState({ min: '', max: '' });
  const [sortBy, setSortBy] = useState('make');
  const [sortDirection, setSortDirection] = useState('asc');
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  // Car categories
  const categories = ['all', 'sedan', 'suv', 'truck', 'wagon', 'coupe', 'convertible', 'hatchback'];
  
  // Car makes - will be populated from actual data
  const [makes, setMakes] = useState(['all']);

  useEffect(() => {
    const loadCars = async () => {
      try {
        const data = await getAllCars();
        setCars(data);
        
        // Extract unique makes from the car data
        const uniqueMakes = ['all', ...new Set(data.map(car => car.make))];
        setMakes(uniqueMakes);
      } catch (err) {
        console.error('Failed to load cars:', err);
        setError('Failed to load cars. Please try again later.');
      } finally {
        setLoading(false);
      }
    };

    loadCars();
  }, []);

  const handleSortChange = (field) => {
    if (sortBy === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortBy(field);
      setSortDirection('asc');
    }
  };

  const clearFilters = () => {
    setSearchTerm('');
    setCategoryFilter('all');
    setMakeFilter('all');
    setPriceRange({ min: '', max: '' });
    setYearRange({ min: '', max: '' });
  };

  const filteredCars = cars
    .filter(car => {
      // Search filter - search in make, model, and description
      const matchesSearch = 
        car.make.toLowerCase().includes(searchTerm.toLowerCase()) ||
        car.model.toLowerCase().includes(searchTerm.toLowerCase()) ||
        car.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        `${car.year} ${car.make} ${car.model}`.toLowerCase().includes(searchTerm.toLowerCase());
      
      // Category filter
      const matchesCategory = categoryFilter === 'all' || car.category === categoryFilter;
      
      // Make filter
      const matchesMake = makeFilter === 'all' || car.make === makeFilter;
      
      // Price range filter
      const matchesMinPrice = !priceRange.min || car.price >= parseFloat(priceRange.min);
      const matchesMaxPrice = !priceRange.max || car.price <= parseFloat(priceRange.max);
      
      // Year range filter
      const matchesMinYear = !yearRange.min || car.year >= parseInt(yearRange.min);
      const matchesMaxYear = !yearRange.max || car.year <= parseInt(yearRange.max);
      
      return matchesSearch && matchesCategory && matchesMake && matchesMinPrice && matchesMaxPrice && matchesMinYear && matchesMaxYear;
    })
    .sort((a, b) => {
      // Sort by field
      if (sortBy === 'price') {
        return sortDirection === 'asc' ? a.price - b.price : b.price - a.price;
      } else if (sortBy === 'year') {
        return sortDirection === 'asc' ? a.year - b.year : b.year - a.year;
      } else if (sortBy === 'mileage') {
        return sortDirection === 'asc' ? a.mileage - b.mileage : b.mileage - a.mileage;
      } else {
        return sortDirection === 'asc'
          ? a[sortBy].localeCompare(b[sortBy])
          : b[sortBy].localeCompare(a[sortBy]);
      }
    });

  if (loading) {
    return (
      <div className="min-h-screen bg-black flex justify-center items-center">
        <div className="w-12 h-12 border-4 border-white border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-black text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="bg-gray-900 border border-red-500 text-red-300 px-4 py-3 rounded relative" role="alert">
            <strong className="font-bold">Error!</strong>
            <span className="block sm:inline"> {error}</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-white mb-2">Browse Our Vehicle Collection</h1>
          <p className="text-gray-300">Find your perfect car from our curated selection of quality vehicles</p>
        </div>
        
        {/* Search and Filter Controls */}
        <div className="bg-gray-900 border border-gray-700 rounded-lg shadow-2xl p-4 mb-6">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0">
            <div className="relative w-full md:w-64">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search className="h-5 w-5 text-gray-400" />
              </div>
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search cars..."
                className="pl-10 pr-3 py-2 border border-gray-600 rounded-md w-full bg-black text-white focus:outline-none focus:ring-2 focus:ring-white focus:border-white"
              />
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="relative">
                <select
                  value={sortBy}
                  onChange={(e) => {
                    setSortBy(e.target.value);
                    setSortDirection('asc');
                  }}
                  className="appearance-none bg-black border border-gray-600 rounded-md pl-3 pr-8 py-2 text-white focus:outline-none focus:ring-2 focus:ring-white focus:border-white"
                >
                  <option value="make">Make</option>
                  <option value="price">Price</option>
                  <option value="year">Year</option>
                  <option value="mileage">Mileage</option>
                </select>
                <div className="absolute right-3 top-1/2 transform -translate-y-1/2 pointer-events-none">
                  {sortDirection === 'asc' ? (
                    <ArrowUp className="h-4 w-4 text-gray-400" />
                  ) : (
                    <ArrowDown className="h-4 w-4 text-gray-400" />
                  )}
                </div>
              </div>
              
              <button
                onClick={() => setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc')}
                className="p-2 border border-gray-600 rounded-md bg-black text-white hover:bg-white hover:text-black transition-all focus:outline-none focus:ring-2 focus:ring-white"
              >
                {sortDirection === 'asc' ? (
                  <ArrowUp className="h-5 w-5" />
                ) : (
                  <ArrowDown className="h-5 w-5" />
                )}
              </button>
              
              <button
                onClick={() => setIsFilterOpen(!isFilterOpen)}
                className="flex items-center space-x-1 p-2 border border-gray-600 rounded-md bg-black text-white hover:bg-white hover:text-black transition-all focus:outline-none focus:ring-2 focus:ring-white"
              >
                <Filter className="h-5 w-5" />
                <span className="hidden sm:inline">Filters</span>
              </button>
            </div>
          </div>
          
          {/* Expanded Filter Options */}
          {isFilterOpen && (
            <div className="mt-4 pt-4 border-t border-gray-700">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <div>
                  <label htmlFor="make-filter" className="block text-sm font-medium text-gray-300 mb-1">
                    Make
                  </label>
                  <select
                    id="make-filter"
                    value={makeFilter}
                    onChange={(e) => setMakeFilter(e.target.value)}
                    className="w-full border border-gray-600 rounded-md px-3 py-2 bg-black text-white focus:outline-none focus:ring-2 focus:ring-white focus:border-white"
                  >
                    {makes.map((make) => (
                      <option key={make} value={make}>
                        {make.charAt(0).toUpperCase() + make.slice(1)}
                      </option>
                    ))}
                  </select>
                </div>
                
                <div>
                  <label htmlFor="category-filter" className="block text-sm font-medium text-gray-300 mb-1">
                    Type
                  </label>
                  <select
                    id="category-filter"
                    value={categoryFilter}
                    onChange={(e) => setCategoryFilter(e.target.value)}
                    className="w-full border border-gray-600 rounded-md px-3 py-2 bg-black text-white focus:outline-none focus:ring-2 focus:ring-white focus:border-white"
                  >
                    {categories.map((category) => (
                      <option key={category} value={category}>
                        {category.charAt(0).toUpperCase() + category.slice(1)}
                      </option>
                    ))}
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-1">
                    Price Range
                  </label>
                  <div className="flex items-center space-x-2">
                    <input
                      type="number"
                      placeholder="Min"
                      value={priceRange.min}
                      onChange={(e) => setPriceRange({ ...priceRange, min: e.target.value })}
                      className="w-full border border-gray-600 rounded-md px-3 py-2 bg-black text-white focus:outline-none focus:ring-2 focus:ring-white focus:border-white"
                    />
                    <span className="text-gray-400">to</span>
                    <input
                      type="number"
                      placeholder="Max"
                      value={priceRange.max}
                      onChange={(e) => setPriceRange({ ...priceRange, max: e.target.value })}
                      className="w-full border border-gray-600 rounded-md px-3 py-2 bg-black text-white focus:outline-none focus:ring-2 focus:ring-white focus:border-white"
                    />
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-1">
                    Year Range
                  </label>
                  <div className="flex items-center space-x-2">
                    <input
                      type="number"
                      placeholder="Min"
                      value={yearRange.min}
                      onChange={(e) => setYearRange({ ...yearRange, min: e.target.value })}
                      className="w-full border border-gray-600 rounded-md px-3 py-2 bg-black text-white focus:outline-none focus:ring-2 focus:ring-white focus:border-white"
                    />
                    <span className="text-gray-400">to</span>
                    <input
                      type="number"
                      placeholder="Max"
                      value={yearRange.max}
                      onChange={(e) => setYearRange({ ...yearRange, max: e.target.value })}
                      className="w-full border border-gray-600 rounded-md px-3 py-2 bg-black text-white focus:outline-none focus:ring-2 focus:ring-white focus:border-white"
                    />
                  </div>
                </div>
              </div>
              
              <div className="mt-4 flex justify-end">
                <button
                  onClick={clearFilters}
                  className="bg-gray-800 text-white px-4 py-2 rounded-md hover:bg-white hover:text-black transition-all border border-gray-600 hover:border-gray-300 focus:outline-none focus:ring-2 focus:ring-white"
                >
                  Clear Filters
                </button>
              </div>
            </div>
          )}
        </div>
        
        {/* Results Count */}
        <div className="mb-4 flex flex-col md:flex-row justify-between items-start md:items-center space-y-2 md:space-y-0">
          <p className="text-gray-300">
            Showing {filteredCars.length} of {cars.length} vehicles
          </p>
          
          {/* Quick Stats */}
          <div className="flex flex-wrap items-center space-x-6 text-sm text-gray-400">
            <div className="flex items-center">
              <Car className="h-4 w-4 mr-1" />
              <span>{cars.filter(car => car.availability === 'Available').length} Available</span>
            </div>
            <div className="flex items-center">
              <Calendar className="h-4 w-4 mr-1" />
              <span>Years: {Math.min(...cars.map(c => c.year))} - {Math.max(...cars.map(c => c.year))}</span>
            </div>
            <div className="flex items-center">
              <Gauge className="h-4 w-4 mr-1" />
              <span>From ${Math.min(...cars.map(c => c.price)).toLocaleString()}</span>
            </div>
          </div>
        </div>
        
        {/* Car Grid */}
        {filteredCars.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {filteredCars.map((car) => (
              <CarCard key={car.id} car={car} />
            ))}
          </div>
        ) : (
          <div className="bg-gray-900 border border-gray-700 rounded-lg shadow-2xl p-8 text-center mb-12">
            <Car className="h-16 w-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-white mb-2">No vehicles found</h3>
            <p className="text-gray-400 mb-4">
              Try adjusting your search or filter criteria to find what you're looking for.
            </p>
            <button
              onClick={clearFilters}
              className="inline-flex items-center px-4 py-2 border-2 border-white text-sm font-medium rounded-md text-black bg-white hover:bg-black hover:text-white transition-all focus:outline-none focus:ring-2 focus:ring-white"
            >
              Clear All Filters
            </button>
          </div>
        )}
        
        {/* Call to Action Section */}
        {filteredCars.length > 0 && (
          <div className="bg-gray-900 border border-gray-700 rounded-lg p-8 text-center">
            <h2 className="text-2xl font-bold text-white mb-4">
              Didn't Find What You're Looking For?
            </h2>
            <p className="text-gray-300 mb-6">
              Our team can help you find the perfect vehicle or explore our complete digital catalog.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <button className="inline-flex items-center px-6 py-3 border-2 border-white text-base font-medium rounded-md text-black bg-white hover:bg-black hover:text-white transition-all focus:outline-none focus:ring-2 focus:ring-white">
                Contact Sales Team
              </button>
              <a
                href="https://heyzine.com/flip-book/1ccf79682d.html"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center px-6 py-3 border-2 border-white text-base font-medium rounded-md text-white bg-transparent hover:bg-white hover:text-black transition-all focus:outline-none focus:ring-2 focus:ring-white"
              >
                View Full Catalog
                <ExternalLink className="ml-2 h-5 w-5" />
              </a>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Cars;