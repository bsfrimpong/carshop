import React, { useEffect, useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronLeft, ChevronRight, Car, Shield, Star, MapPin, Zap, Battery, Leaf, Globe, Users, Award, ExternalLink } from 'lucide-react';
import { getFeaturedCars } from '../services/Products';
import CarCard from '../components/shop/ProductCard';

const Home = () => {
  const [featuredCars, setFeaturedCars] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentSlide, setCurrentSlide] = useState(0);
  const sliderRef = useRef(null);
  const intervalRef = useRef(null);

  // Banner data for Global Holdings
  const banners = [
    {
      image: '/images/products/car1.jpg',
      title: 'Global Vehicle Sales and Leasing',
      subtitle: 'Your trusted partner for premium vehicle sales and leasing solutions in Ghana and sub-Saharan Africa.',
      icon: Globe
    },
    {
      image: '/images/products/car2.jpeg',
      title: 'Sustainable Transportation Solutions',
      subtitle: 'Leading the transition to sustainable transportation with electric and hybrid vehicles for a cleaner future.',
      icon: Leaf
    },
    {
      image: '/images/products/car3.jpeg',
      title: 'Premium Vehicle Collection',
      subtitle: 'From Tesla to Toyota, Mercedes to BYD - discover our comprehensive range of premium vehicles.',
      icon: Car
    }
  ];

  // Available car brands from Global Holdings
  const availableBrands = [
    { name: 'SOLAR ONE', category: 'Electric' },
    { name: 'MODEL A', category: 'Tesla' },
    { name: 'HONDA E:NS1', category: 'Hybrid' },
    { name: 'TOYOTA BZ4X', category: 'Electric' },
    { name: 'MERCEDES EQA', category: 'Electric' },
    { name: 'BYD QIN', category: 'Electric' },
    { name: 'BYD SEAGUL', category: 'Electric' },
    { name: 'LIVAN RL7', category: 'SUV' },
    { name: 'LIVAN RL9', category: 'SUV' },
    { name: 'DONGFENG S1', category: 'Sedan' },
    { name: 'VW ID4 PRO', category: 'Electric' },
    { name: 'VW IDC PRO', category: 'Electric' },
    { name: 'BYD SONG L', category: 'SUV' },
    { name: 'BYD TANG', category: 'SUV' },
    { name: 'BENZ EQA', category: 'Electric' },
    { name: 'BMW I3 SEDAN', category: 'Electric' },
    { name: 'BMW IX3 SUV', category: 'Electric' },
    { name: 'AIR C5', category: 'Sedan' },
    { name: 'TESLA MODEL 3', category: 'Electric' },
    { name: 'TESLA MODEL Y', category: 'Electric' }
  ];

  // Auto slide function
  useEffect(() => {
    const startAutoSlide = () => {
      intervalRef.current = setInterval(() => {
        setCurrentSlide(prev => (prev + 1) % banners.length);
      }, 5000);
    };

    startAutoSlide();

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [banners.length]);

  // Handle slider navigation
  const goToSlide = (index) => {
    setCurrentSlide(index);
  };

  const nextSlide = () => {
    setCurrentSlide(prev => (prev + 1) % banners.length);
  };

  const prevSlide = () => {
    setCurrentSlide(prev => (prev - 1 + banners.length) % banners.length);
  };

  // Load featured cars
  useEffect(() => {
    const loadFeaturedCars = async () => {
      try {
        const cars = await getFeaturedCars();
        setFeaturedCars(cars);
      } catch (error) {
        console.error('Failed to load featured cars:', error);
      } finally {
        setLoading(false);
      }
    };

    loadFeaturedCars();
  }, []);

  return (
    <div className="flex flex-col min-h-screen relative bg-black">
      {/* Hero Section */}
      <section className="relative h-[90vh] overflow-hidden bg-black">
        {/* Sliding Banners */}
        <div className="absolute inset-0 w-full h-full flex transition-transform duration-1000 ease-in-out"
          style={{ transform: `translateX(-${currentSlide * 100}%)` }}>
          {banners.map((banner, index) => (
            <div key={index} className="relative min-w-full h-full">
              {/* Background image */}
              <div className="absolute inset-0">
                <img
                  src={banner.image}
                  alt={banner.title}
                  className="w-full h-full object-cover brightness-[0.3] contrast-125"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/70 to-black/80"></div>
              </div>

              {/* Overlay content */}
              <div className="relative z-20 h-full flex items-center justify-center">
                <div className="text-center text-white max-w-4xl px-4">
                  <div className="mb-6">
                    {React.createElement(banner.icon, { 
                      className: "h-20 w-20 mx-auto text-white animate-pulse drop-shadow-2xl" 
                    })}
                  </div>
                  <h1 className="text-5xl md:text-7xl font-extrabold drop-shadow-2xl mb-6 animate-fade-in text-white tracking-tight">
                    {banner.title}
                  </h1>
                  <p className="text-xl md:text-3xl drop-shadow-xl mb-8 animate-fade-in-delay font-light text-gray-100">
                    {banner.subtitle}
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <a
                      href="https://heyzine.com/flip-book/1ccf79682d.html"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center px-10 py-5 border-2 border-white text-xl font-semibold rounded-md bg-white text-black hover:bg-black hover:text-white transform hover:scale-105 transition-all shadow-2xl"
                    >
                      Browse Our Catalog
                      <ExternalLink className="ml-3 h-7 w-7" />
                    </a>
                    <Link
                      to="/contact"
                      className="inline-flex items-center px-10 py-5 border-2 border-white text-xl font-semibold rounded-md text-white bg-transparent hover:bg-white hover:text-black transform hover:scale-105 transition-all shadow-2xl"
                    >
                      Get Quote
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Navigation Dots */}
        <div className="absolute bottom-6 left-0 right-0 z-30 flex justify-center space-x-3">
          {banners.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`w-4 h-4 rounded-full transition-colors duration-300 ${
                currentSlide === index
                  ? "bg-white shadow-lg"
                  : "bg-white/50 hover:bg-white/80"
              }`}
            ></button>
          ))}
        </div>

        {/* Navigation Arrows */}
        <button
          onClick={prevSlide}
          className="absolute left-6 top-1/2 transform -translate-y-1/2 z-30 p-3 rounded-full text-white bg-black/60 hover:bg-white hover:text-black transition-all border border-white/30"
        >
          <ChevronLeft className="h-6 w-6" />
        </button>
        <button
          onClick={nextSlide}
          className="absolute right-6 top-1/2 transform -translate-y-1/2 z-30 p-3 rounded-full text-white bg-black/60 hover:bg-white hover:text-black transition-all border border-white/30"
        >
          <ChevronRight className="h-6 w-6" />
        </button>
      </section>

      {/* About Global Holdings Section */}
      <section className="py-16 bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-extrabold text-white mb-6">About Global Holdings</h2>
              <div className="space-y-4 text-gray-300 text-lg leading-relaxed">
                <p>
                  Global Vehicle Sales and Leasing is an independently owned company registered in the Republic of 
                  Ghana and which has made the acquaintance of its Global Holdings management team.
                </p>
                <p>
                  We decided to be committed to sustainable industry and as such, we are determined to play our part in 
                  the country and sub-Saharan Africa by making brand new and easily accessible and affordable. 
                </p>
                <p>
                  The company's new goal is to always strive to exceed the client's expectations and create financing to 
                  make advanced, eco-friendly and highly sustainable vehicles.
                </p>
                <p>
                  We serve to understand our clients' individual needs and to deliver utmost services with excellence coupled with 
                  trust. We also look forward to promoting efficient and effective transportation that align with 
                  global best practices, committed to serving diverse communities.
                </p>
              </div>
              <div className="mt-8">
                <Link
                  to="/about"
                  className="inline-flex items-center px-6 py-3 border-2 border-white text-base font-medium rounded-md bg-transparent text-white hover:bg-white hover:text-black transform hover:scale-105 transition-all"
                >
                  Learn More About Us
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-6">
              <div className="bg-black border border-gray-700 p-6 rounded-lg text-center">
                <Users className="h-12 w-12 text-white mx-auto mb-4" />
                <h3 className="text-2xl font-bold text-white mb-2">2000+</h3>
                <p className="text-gray-300">Satisfied Customers</p>
              </div>
              <div className="bg-black border border-gray-700 p-6 rounded-lg text-center">
                <Car className="h-12 w-12 text-white mx-auto mb-4" />
                <h3 className="text-2xl font-bold text-white mb-2">20+</h3>
                <p className="text-gray-300">Vehicle Models</p>
              </div>
              <div className="bg-black border border-gray-700 p-6 rounded-lg text-center">
                <Globe className="h-12 w-12 text-white mx-auto mb-4" />
                <h3 className="text-2xl font-bold text-white mb-2">5+</h3>
                <p className="text-gray-300">Countries Served</p>
              </div>
              <div className="bg-black border border-gray-700 p-6 rounded-lg text-center">
                <Award className="h-12 w-12 text-white mx-auto mb-4" />
                <h3 className="text-2xl font-bold text-white mb-2">10+</h3>
                <p className="text-gray-300">Years Experience</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Cars Shop Section */}
      <section className="py-16 bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-extrabold text-white mb-4">
              Featured Vehicles
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Discover our premium selection of vehicles available for purchase. 
              Advanced technology, exceptional performance, and innovative design.
            </p>
          </div>

          {loading ? (
            <div className="flex justify-center py-12">
              <div className="w-12 h-12 border-4 border-white border-t-transparent rounded-full animate-spin"></div>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {featuredCars.map((car) => (
                <CarCard key={car.id} car={car} />
              ))}
            </div>
          )}

          <div className="mt-12 text-center">
            <Link
              to="/shop"
              className="inline-flex items-center px-8 py-4 border-2 border-white text-lg font-medium rounded-md shadow-sm text-white bg-transparent hover:bg-white hover:text-black transform hover:scale-105 transition-all"
            >
              View All Vehicles
              <ArrowRight className="ml-2 h-6 w-6" />
            </Link>
          </div>
        </div>
      </section>

      {/* Available Cars Catalog Section */}
      <section className="py-16 bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-extrabold text-white mb-4">
              Complete Vehicle Catalog
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto mb-8">
              Explore our comprehensive collection of premium vehicles from leading global brands. 
              From electric to hybrid, sedans to SUVs - find your perfect match.
            </p>
            <a
              href="https://heyzine.com/flip-book/1ccf79682d.html"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center px-8 py-4 border-2 border-white text-lg font-medium rounded-md text-white bg-transparent hover:bg-white hover:text-black transform hover:scale-105 transition-all mb-12"
            >
              View Full Digital Catalog
              <ExternalLink className="ml-2 h-6 w-6" />
            </a>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {availableBrands.map((brand, index) => (
              <div key={index} className="bg-black border border-gray-700 p-4 rounded-lg text-center hover:border-white transition-all group">
                <Car className="h-8 w-8 text-white mx-auto mb-3 group-hover:scale-110 transition-transform" />
                <h3 className="font-semibold text-white text-sm mb-1">{brand.name}</h3>
                <p className="text-gray-400 text-xs">{brand.category}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Services */}
      <section className="py-16 bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-extrabold text-white mb-4">
              Our Vision & Mission
            </h2>
            <p className="text-xl text-gray-300">
              Leading sustainable transportation solutions across Africa
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-black border border-gray-700 p-8 rounded-xl shadow-2xl">
              <div className="w-16 h-16 bg-white text-black rounded-full flex items-center justify-center mb-6">
                <Globe className="h-8 w-8" />
              </div>
              <h3 className="text-2xl font-semibold text-white mb-4">Our Vision</h3>
              <p className="text-gray-300">
                Our vision is to be the most preferred e-mobility specialists of choice in Ghana and sub-Saharan Africa 
                and one other market we serve.
              </p>
            </div>
            
            <div className="bg-black border border-gray-700 p-8 rounded-xl shadow-2xl">
              <div className="w-16 h-16 bg-white text-black rounded-full flex items-center justify-center mb-6">
                <Users className="h-8 w-8" />
              </div>
              <h3 className="text-2xl font-semibold text-white mb-4">Our Mission</h3>
              <p className="text-gray-300">
                Serving to understand our customers' needs and to deliver utmost services with 
                excellence coupled with trust. We also look forward towards sustainable 
                transportation options to diverse communities. Committed to delivering quality 
                service backed with exceptional quality.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-16 bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-extrabold text-white mb-4">
              Trusted by Ghana's Professionals
            </h2>
            <p className="text-xl text-gray-300">
              Join 800+ doctors and 1500+ military personnel driving our premium vehicles
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-gray-900 border border-gray-700 p-6 rounded-lg shadow-2xl">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center mr-4">
                  <span className="text-black font-bold">Dr</span>
                </div>
                <div>
                  <h4 className="font-semibold text-white">Dr. Sarah Mensah</h4>
                  <p className="text-gray-400 text-sm">Cardiologist, Korle-Bu</p>
                </div>
              </div>
              <p className="text-gray-300 italic">
                "Global Holdings provided excellent service. My Tesla Model 3 is perfect for my daily commute. 
                Professional service and competitive pricing."
              </p>
            </div>
            
            <div className="bg-gray-900 border border-gray-700 p-6 rounded-lg shadow-2xl">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center mr-4">
                  <span className="text-black font-bold">Maj</span>
                </div>
                <div>
                  <h4 className="font-semibold text-white">Major Kwame Asante</h4>
                  <p className="text-gray-400 text-sm">Ghana Armed Forces</p>
                </div>
              </div>
              <p className="text-gray-300 italic">
                "The BMW IX3 SUV's performance and reliability are outstanding. 
                Global Holdings made the entire process seamless and professional."
              </p>
            </div>
            
            <div className="bg-gray-900 border border-gray-700 p-6 rounded-lg shadow-2xl">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center mr-4">
                  <span className="text-black font-bold">Dr</span>
                </div>
                <div>
                  <h4 className="font-semibold text-white">Dr. James Osei</h4>
                  <p className="text-gray-400 text-sm">Surgeon, 37 Military Hospital</p>
                </div>
              </div>
              <p className="text-gray-300 italic">
                "Excellent financing options and customer service. My Mercedes EQA 
                is exactly what I needed for both city and highway driving."
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="bg-gradient-to-r from-black via-gray-900 to-black py-16 border-t border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-extrabold text-white mb-6">
            Ready to Drive Your Dream Car?
          </h2>
          <p className="max-w-3xl mx-auto text-xl text-gray-300 mb-10">
            Experience premium quality vehicles with flexible financing options. 
            Browse our catalog and discover the perfect vehicle for your lifestyle.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <a
              href="https://heyzine.com/flip-book/1ccf79682d.html"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center px-8 py-4 border-2 border-white text-lg font-medium rounded-md text-black bg-white hover:bg-transparent hover:text-white transform hover:scale-110 transition-all"
            >
              Browse Digital Catalog
              <ExternalLink className="ml-3 h-6 w-6" />
            </a>
            <Link
              to="/contact"
              className="inline-flex items-center px-8 py-4 border-2 border-white text-lg font-medium rounded-md text-white bg-transparent hover:bg-white hover:text-black transform hover:scale-110 transition-all"
            >
              Get Quote Today
            </Link>
          </div>
        </div>
      </section>

      {/* Contact & Location Section */}
      <section className="bg-black py-16 border-t border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12">
          
          {/* Left Column – Showrooms */}
          <div className="text-center lg:text-left">
            <h2 className="text-3xl font-extrabold text-white mb-6">
              Visit Our Showrooms
            </h2>
            <p className="text-lg text-gray-300 mb-8">
              Experience our premium vehicle collection in person. Test drive, explore features, 
              and speak with our certified specialists.
            </p>
            <div className="space-y-4 text-gray-300">
              <div className="flex items-center justify-center lg:justify-start">
                <MapPin className="h-5 w-5 text-white mr-3" />
                <span><strong className="text-white">Global Holdings Accra</strong> – East Legon, Greater Accra</span>
              </div>
              <div className="flex items-center justify-center lg:justify-start">
                <MapPin className="h-5 w-5 text-white mr-3" />
                <span><strong className="text-white">Global Holdings Kumasi</strong> – Adum, Ashanti Region</span>
              </div>
              <div className="flex items-center justify-center lg:justify-start">
                <MapPin className="h-5 w-5 text-white mr-3" />
                <span><strong className="text-white">Global Holdings Takoradi</strong> – European Town, Western Region</span>
              </div>
              <div className="flex items-center justify-center lg:justify-start">
                <MapPin className="h-5 w-5 text-white mr-3" />
                <span><strong className="text-white">Global Holdings Tamale</strong> – Central Business District, Northern Region</span>
              </div>
            </div>
            <div className="mt-8">
              <Link
                to="/locations"
                className="inline-flex items-center px-6 py-3 border-2 border-white text-base font-medium rounded-md bg-transparent text-white hover:bg-white hover:text-black transform hover:scale-105 transition-all"
              >
                Find Your Nearest Showroom
                <MapPin className="ml-2 h-5 w-5" />
              </Link>
            </div>
          </div>

          {/* Right Column – Quick Contact */}
          <div className="bg-gray-900 border border-gray-700 p-8 rounded-lg shadow-2xl">
            <h3 className="text-2xl font-bold text-white mb-6 text-center">
              Get Your Dream Car Today
            </h3>
            <p className="text-gray-300 mb-6 text-center">
              Ready to upgrade? Contact us for pricing, financing options, 
              and to schedule your test drive experience.
            </p>
            
            {/* Quick Contact Form */}
            <form className="space-y-4">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-1">Full Name</label>
                <input 
                  type="text" 
                  id="name" 
                  name="name" 
                  className="w-full p-3 border border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-white bg-black text-white" 
                  required 
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-1">Email</label>
                <input 
                  type="email" 
                  id="email" 
                  name="email" 
                  className="w-full p-3 border border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-white bg-black text-white" 
                  required 
                />
              </div>
              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-gray-300 mb-1">Phone Number</label>
                <input 
                  type="tel" 
                  id="phone" 
                  name="phone" 
                  placeholder="+233 XX XXX XXXX"
                  className="w-full p-3 border border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-white bg-black text-white placeholder-gray-500" 
                  required 
                />
              </div>
              <div>
                <label htmlFor="interest" className="block text-sm font-medium text-gray-300 mb-1">Vehicle Interest</label>
                <select 
                  id="interest" 
                  name="interest" 
                  className="w-full p-3 border border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-white bg-black text-white"
                >
                  <option value="browsing">Just browsing</option>
                  <option value="tesla">Tesla Models</option>
                  <option value="byd">BYD Electric Vehicles</option>
                  <option value="mercedes">Mercedes Electric</option>
                  <option value="bmw">BMW Electric</option>
                  <option value="toyota">Toyota Hybrid</option>
                  <option value="financing">Financing options</option>
                  <option value="testdrive">Test drive request</option>
                </select>
              </div>
              <button
                type="submit"
                className="w-full bg-white text-black py-3 px-6 rounded-md hover:bg-gray-200 transform hover:scale-105 transition-all font-medium"
              >
                Request Information
              </button>
            </form>

            {/* Direct Contact */}
            <div className="mt-8 pt-6 border-t border-gray-700 text-center">
              <p className="text-gray-300 mb-2">Or call our specialists:</p>
              <p className="text-2xl font-bold text-white mb-2">+233 123 456 789</p>
              <p className="text-sm text-gray-400">Available Mon-Sat, 8:00 AM - 6:00 PM</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;