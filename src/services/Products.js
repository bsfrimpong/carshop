import { api } from './api';

// In a real implementation, these would be actual API calls
// For demonstration purposes, we'll use mock data

// Mock BYD electric car data
const mockCars = [
  {
    id: 1,
    make: 'BYD',
    model: 'Atto 3',
    year: 2024,
    price: 45000,
    oldPrice: 48000,
    mileage: 2500,
    transmission: 'Single-Speed Automatic',
    color: 'Surf Blue',
    condition: 'New',
    vin: 'BYD1AT3245X012456',
    batteryCapacity: 60.5,
    range: 420,
    chargingTime: '30 min (10-80%)',
    efficiency: '13.9 kWh/100km',
    doors: 5,
    seats: 5,
    drivetrain: 'FWD',
    stockQuantity: 1,
    sku: 'BYD-ATT-24001',
    category: 'suv',
    imageUrl: '/images/products/car1.jpg',
    images: [
      '/images/products/car2.jpeg',
      '/images/products/car3.jpeg',
      '/images/products/car4.jpeg',
    ],
    features: ['15.6" Rotating Screen', 'Heat Pump', 'V2L Discharge', 'BYD App Connect', 'DiLink Smart System', 'Panoramic Sunroof'],
    description: 'The BYD Atto 3 is a modern electric SUV featuring cutting-edge battery technology and smart connectivity. Perfect for professionals seeking reliable, eco-friendly transportation.',
    location: 'Accra Showroom',
    availability: 'Available',
    isNew: true,
    isFeatured: true
  },
  {
    id: 2,
    make: 'BYD',
    model: 'Dolphin',
    year: 2024,
    price: 35000,
    mileage: 1200,
    transmission: 'Single-Speed Automatic',
    color: 'Knight Black',
    condition: 'New',
    vin: 'BYD2DOL345X098765',
    batteryCapacity: 44.9,
    range: 340,
    chargingTime: '25 min (10-80%)',
    efficiency: '12.8 kWh/100km',
    doors: 5,
    seats: 5,
    drivetrain: 'FWD',
    stockQuantity: 1,
    sku: 'BYD-DOL-24002',
    category: 'hatchback',
    imageUrl: '/images/products/car5.jpeg',
    images: [
      '/images/products/car6.jpeg',
      '/images/products/car5.jpeg'
    ],
    features: ['12.8" Adaptive Screen', 'NFC Phone Key', 'BYD App Remote Control', 'Intelligent Voice Control', 'Wireless Phone Charging'],
    description: 'The BYD Dolphin combines stylish design with efficient electric performance. Ideal compact car for urban professionals and daily commuting.',
    location: 'East Legon Depot',
    availability: 'Available',
    isNew: true,
    isFeatured: true
  },
  {
    id: 3,
    make: 'BYD',
    model: 'Seal',
    year: 2024,
    price: 55000,
    mileage: 800,
    transmission: 'Single-Speed Automatic',
    color: 'Aurora Green',
    condition: 'New',
    vin: 'BYD3SEA567X123ABC',
    batteryCapacity: 82.5,
    range: 570,
    chargingTime: '37 min (10-80%)',
    efficiency: '14.2 kWh/100km',
    doors: 4,
    seats: 5,
    drivetrain: 'RWD',
    stockQuantity: 1,
    sku: 'BYD-SEA-24003',
    category: 'sedan',
    imageUrl: '/images/products/car7.jpeg',
    images: [
      '/images/products/car7.jpeg',
    ],
    features: ['15.6" 4K Touchscreen', 'Dynaudio Premium Audio', 'Air Suspension', 'iTAC Torque Control', 'Blade Battery Technology'],
    description: 'The flagship BYD Seal sedan offers premium electric luxury with exceptional range and performance. Perfect for executives and professionals.',
    location: 'Kumasi Branch',
    availability: 'Available',
    isNew: true,
    isFeatured: true
  },
  {
    id: 4,
    make: 'BYD',
    model: 'Tang',
    year: 2024,
    price: 65000,
    mileage: 500,
    transmission: 'Dual-Motor AWD',
    color: 'Pearl White',
    condition: 'New',
    vin: 'BYD4TAN987X321XYZ',
    batteryCapacity: 108.8,
    range: 505,
    chargingTime: '45 min (10-80%)',
    efficiency: '19.5 kWh/100km',
    doors: 5,
    seats: 7,
    drivetrain: 'AWD',
    stockQuantity: 1,
    sku: 'BYD-TAN-24004',
    category: 'suv',
    imageUrl: '/images/products/car8.jpeg',
    images: [
      '/images/products/car8.jpeg',
      '/images/products/car9.jpeg',
    ],
    features: ['Captain Seats', '15.6" Central Display', 'Premium Nappa Leather', 'Dual-Motor AWD', '7-Seat Configuration', 'Advanced Driver Assistance'],
    description: 'The BYD Tang is a premium 7-seater electric SUV with powerful dual-motor performance. Ideal for large families and professionals needing space.',
    location: 'Airport City Branch',
    availability: 'Available',
    isNew: true,
    isFeatured: true
  },
  {
    id: 5,
    make: 'BYD',
    model: 'Han EV',
    year: 2023,
    price: 58000,
    oldPrice: 62000,
    mileage: 8500,
    transmission: 'Single-Speed Automatic',
    color: 'Moonlight Silver',
    condition: 'Demo',
    vin: 'BYD5HAN555X444321',
    batteryCapacity: 85.4,
    range: 521,
    chargingTime: '35 min (10-80%)',
    efficiency: '15.8 kWh/100km',
    doors: 4,
    seats: 5,
    drivetrain: 'FWD',
    stockQuantity: 1,
    sku: 'BYD-HAN-23005',
    category: 'sedan',
    imageUrl: '/images/products/car10.jpeg',
    images: [
      '/images/products/car10.jpeg',
      '/images/products/car10.jpeg',
      '/images/products/car10.jpeg'
    ],
    features: ['15.6" 4K Rotating Display', 'DiPilot Intelligent Driving', 'Premium Sound System', 'Ambient Lighting', 'Wireless Charging'],
    description: 'Demo BYD Han EV executive sedan with premium features and long range. Low mileage demo vehicle with full warranty coverage.',
    location: 'Accra Showroom',
    availability: 'Available',
    isNew: false,
    isFeatured: true
  },
  {
    id: 6,
    make: 'BYD',
    model: 'Song Plus EV',
    year: 2024,
    price: 42000,
    mileage: 1500,
    transmission: 'Single-Speed Automatic',
    color: 'Dragon Face Red',
    condition: 'New',
    vin: 'BYD6SON111X222344',
    batteryCapacity: 71.7,
    range: 505,
    chargingTime: '32 min (10-80%)',
    efficiency: '14.1 kWh/100km',
    doors: 5,
    seats: 5,
    drivetrain: 'FWD',
    stockQuantity: 1,
    sku: 'BYD-SON-24006',
    category: 'suv',
    imageUrl: '/images/products/car11.jpeg',
    images: [
      '/images/products/car11.jpeg',
      '/images/products/car11.jpeg',
    ],
    features: ['12.8" Adaptive Screen', 'Panoramic Sunroof', 'Smart Key Entry', 'Voice Control', 'BYD Cloud Services'],
    description: 'The BYD Song Plus EV offers spacious family comfort with advanced electric technology. Perfect for families and professionals seeking versatility.',
    location: 'Takoradi Office',
    availability: 'Available',
    isNew: true,
    isFeatured: true
  },
  {
    id: 7,
    make: 'BYD',
    model: 'Yuan Plus',
    year: 2024,
    price: 38000,
    mileage: 3200,
    transmission: 'Single-Speed Automatic',
    color: 'Crystal Blue',
    condition: 'New',
    vin: 'BYD7YUA999X888776',
    batteryCapacity: 50.1,
    range: 430,
    chargingTime: '28 min (10-80%)',
    efficiency: '11.6 kWh/100km',
    doors: 5,
    seats: 5,
    drivetrain: 'FWD',
    stockQuantity: 1,
    sku: 'BYD-YUA-24007',
    category: 'crossover',
    imageUrl: '/images/products/car12.jpeg',
    images: [
      '/images/products/car12.jpeg',
      '/images/products/car12.jpeg',
    ],
    features: ['10.1" Touchscreen', 'LED Matrix Headlights', 'Intelligent Climate Control', 'Mobile App Integration', 'Eco Driving Mode'],
    description: 'Compact and efficient BYD Yuan Plus crossover with excellent urban maneuverability. Great entry-level electric vehicle for professionals.',
    location: 'Tamale Office',
    availability: 'Available',
    isNew: true,
    isFeatured: false
  },
  {
    id: 8,
    make: 'BYD',
    model: 'Qin Plus EV',
    year: 2024,
    price: 33000,
    mileage: 900,
    transmission: 'Single-Speed Automatic',
    color: 'Titanium Gray',
    condition: 'New',
    vin: 'BYD8QIN123X456789',
    batteryCapacity: 57.6,
    range: 600,
    chargingTime: '30 min (10-80%)',
    efficiency: '9.6 kWh/100km',
    doors: 4,
    seats: 5,
    drivetrain: 'FWD',
    stockQuantity: 1,
    sku: 'BYD-QIN-24008',
    category: 'sedan',
    imageUrl: '/images/products/car13.jpeg',
    images: [
      '/images/products/car13.jpeg',
    ],
    features: ['12.8" Rotating Screen', 'DiLink 4.0 System', 'Blade Battery', 'Smart Voice Assistant', 'Remote Vehicle Control'],
    description: 'The BYD Qin Plus EV combines affordability with impressive range and efficiency. Perfect sedan for cost-conscious professionals.',
    location: 'East Legon Depot',
    availability: 'Available',
    isNew: true,
    isFeatured: true
  },
  {
    id: 9,
    make: 'BYD',
    model: 'e6',
    year: 2023,
    price: 40000,
    mileage: 12000,
    transmission: 'Single-Speed Automatic',
    color: 'Commercial White',
    condition: 'Pre-Owned',
    vin: 'BYD9E6554X332211',
    batteryCapacity: 71.7,
    range: 522,
    chargingTime: '35 min (10-80%)',
    efficiency: '13.7 kWh/100km',
    doors: 5,
    seats: 5,
    drivetrain: 'FWD',
    stockQuantity: 1,
    sku: 'BYD-E6-23009',
    category: 'mpv',
    imageUrl: '/images/products/car14.jpeg',
    images: [
      '/images/products/car14.jpeg',
      '/images/products/car14.jpeg',
    ],
    features: ['Spacious Interior', 'Commercial Grade Build', 'Fleet Management Ready', 'Durable Design', 'Extended Warranty'],
    description: 'Pre-owned BYD e6 MPV with commercial-grade reliability. Excellent for business use, taxi services, or large family transportation.',
    location: 'Kumasi Branch',
    availability: 'Available',
    isNew: false,
    isFeatured: false
  },
  {
    id: 10,
    make: 'BYD',
    model: 'T3',
    year: 2024,
    price: 28000,
    mileage: 500,
    transmission: 'Single-Speed Automatic',
    color: 'Commercial Blue',
    condition: 'New',
    vin: 'BYD10T3788X990123',
    batteryCapacity: 50.3,
    range: 300,
    chargingTime: '40 min (10-80%)',
    efficiency: '16.8 kWh/100km',
    doors: 2,
    seats: 2,
    drivetrain: 'FWD',
    stockQuantity: 1,
    sku: 'BYD-T3-24010',
    category: 'commercial',
    imageUrl: '/images/products/car10.jpeg',
    images: [
      '/images/products/car10.jpeg',
    ],
    features: ['Commercial Payload', 'Fleet Integration', 'GPS Tracking Ready', 'Low Operating Cost', 'Extended Warranty'],
    description: 'BYD T3 commercial electric van perfect for delivery services and small business logistics. Reliable and cost-effective electric commercial vehicle.',
    location: 'Airport City Branch',
    availability: 'Available',
    isNew: true,
    isFeatured: false
  }
];

// Get all cars
export const getAllCars = async () => {
  // In a real implementation, this would be:
  // return api.get('/cars');
  
  // Simulating API delay
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(mockCars);
    }, 500);
  });
};

// Get a single car by ID
export const getCarById = async (id) => {
  // In a real implementation, this would be:
  // return api.get(`/cars/${id}`);
  
  // Simulating API delay
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const car = mockCars.find(c => c.id === parseInt(id));
      if (car) {
        resolve(car);
      } else {
        reject(new Error('Car not found'));
      }
    }, 300);
  });
};

// Get featured cars
export const getFeaturedCars = async () => {
  // In a real implementation, this would be:
  // return api.get('/cars/featured');
  
  // Simulating API delay
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(mockCars.filter(c => c.isFeatured));
    }, 500);
  });
};

// Get cars by category
export const getCarsByCategory = async (category) => {
  // In a real implementation, this would be:
  // return api.get(`/cars?category=${category}`);
  
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(mockCars.filter(c => c.category === category));
    }, 300);
  });
};

// Search cars
export const searchCars = async (searchTerm) => {
  // In a real implementation, this would be:
  // return api.get(`/cars/search?q=${searchTerm}`);
  
  return new Promise((resolve) => {
    setTimeout(() => {
      const results = mockCars.filter(car => 
        car.make.toLowerCase().includes(searchTerm.toLowerCase()) ||
        car.model.toLowerCase().includes(searchTerm.toLowerCase()) ||
        car.description.toLowerCase().includes(searchTerm.toLowerCase())
      );
      resolve(results);
    }, 400);
  });
};

// Add a new car (Admin function)
export const addCar = async (carData) => {
  // In a real implementation, this would be:
  // return api.post('/cars', carData);
  
  // Simulating API delay and successful response
  return new Promise((resolve) => {
    setTimeout(() => {
      const newCar = {
        id: mockCars.length + 1,
        stockQuantity: 1,
        availability: 'Available',
        ...carData,
      };
      resolve(newCar);
    }, 700);
  });
};

// Update a car (Admin function)
export const updateCar = async (id, carData) => {
  // In a real implementation, this would be:
  // return api.put(`/cars/${id}`, carData);
  
  // Simulating API delay and successful response
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const carIndex = mockCars.findIndex(c => c.id === parseInt(id));
      if (carIndex !== -1) {
        const updatedCar = {
          ...mockCars[carIndex],
          ...carData,
        };
        resolve(updatedCar);
      } else {
        reject(new Error('Car not found'));
      }
    }, 700);
  });
};

// Update car availability (Admin function)
export const updateCarAvailability = async (id, availability) => {
  // In a real implementation, this would be:
  // return api.patch(`/cars/${id}/availability`, { availability });
  
  // Simulating API delay and successful response
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const carIndex = mockCars.findIndex(c => c.id === parseInt(id));
      if (carIndex !== -1) {
        const updatedCar = {
          ...mockCars[carIndex],
          availability: availability,
          stockQuantity: availability === 'Sold' ? 0 : 1,
        };
        resolve(updatedCar);
      } else {
        reject(new Error('Car not found'));
      }
    }, 500);
  });
};

// Delete a car (Admin function)
export const deleteCar = async (id) => {
  // In a real implementation, this would be:
  // return api.delete(`/cars/${id}`);
  
  // Simulating API delay and successful response
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const carIndex = mockCars.findIndex(c => c.id === parseInt(id));
      if (carIndex !== -1) {
        resolve({ success: true });
      } else {
        reject(new Error('Car not found'));
      }
    }, 500);
  });
};

// Purchase Request Functions

// Submit a purchase request
export const submitPurchaseRequest = async (requestData) => {
  // In a real implementation, this would be:
  // return api.post('/purchase-requests', requestData);
  
  return new Promise((resolve) => {
    setTimeout(() => {
      const request = {
        id: Date.now(),
        orderNumber: `BYD-${Date.now().toString().slice(-6)}`,
        status: 'Pending Payment Verification',
        createdAt: new Date().toISOString(),
        ...requestData,
      };
      resolve(request);
    }, 800);
  });
};

// Get purchase requests (Admin function)
export const getPurchaseRequests = async () => {
  // In a real implementation, this would be:
  // return api.get('/purchase-requests');
  
  // Mock purchase requests with BYD vehicles
  const mockRequests = [
    {
      id: 1,
      orderNumber: 'BYD-123456',
      carId: 1,
      car: mockCars[0], // BYD Atto 3
      customer: {
        fullName: 'Dr. John Mensah',
        email: 'john.mensah@gmail.com',
        phone: '+233 24 123 4567',
        address: 'East Legon, Accra',
        city: 'Accra',
        region: 'Greater Accra',
        idNumber: 'GHA-123456789-1',
        occupation: 'Medical Doctor'
      },
      paymentMethod: 'mobileMoney',
      transactionCode: 'MP220720123456',
      status: 'Pending Payment Verification',
      createdAt: '2025-07-20T10:30:00Z',
      updatedAt: '2025-07-20T10:30:00Z'
    },
    {
      id: 2,
      orderNumber: 'BYD-123457',
      carId: 3, // BYD Seal
      car: mockCars[2],
      customer: {
        fullName: 'Major Sarah Asante',
        email: 'sarah.asante@army.gh',
        phone: '+233 20 987 6543',
        address: 'Burma Camp, Accra',
        city: 'Accra',
        region: 'Greater Accra',
        idNumber: 'GHA-987654321-2',
        occupation: 'Military Officer'
      },
      paymentMethod: 'bankTransfer',
      transactionCode: 'BT220720987654',
      status: 'Payment Verified',
      trackingNumber: 'BYD-TRK-ABC123',
      createdAt: '2025-07-19T14:15:00Z',
      updatedAt: '2025-07-20T09:45:00Z'
    }
  ];
  
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(mockRequests);
    }, 600);
  });
};

// Update purchase request status (Admin function)
export const updatePurchaseRequestStatus = async (id, status, trackingNumber = null) => {
  // In a real implementation, this would be:
  // return api.patch(`/purchase-requests/${id}`, { status, trackingNumber });
  
  return new Promise((resolve) => {
    setTimeout(() => {
      const updatedRequest = {
        id,
        status,
        trackingNumber,
        updatedAt: new Date().toISOString()
      };
      resolve(updatedRequest);
    }, 500);
  });
};

// Get purchase request by order number
export const getPurchaseRequestByOrderNumber = async (orderNumber) => {
  // In a real implementation, this would be:
  // return api.get(`/purchase-requests/order/${orderNumber}`);
  
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      // Mock data - in real implementation this would query the database
      const mockRequest = {
        id: 1,
        orderNumber: orderNumber,
        carId: 1,
        car: mockCars[0], // BYD Atto 3
        customer: {
          fullName: 'Dr. John Mensah',
          email: 'john.mensah@gmail.com'
        },
        status: 'Payment Verified',
        trackingNumber: 'BYD-TRK-XYZ789',
        estimatedDelivery: '2025-07-25',
        createdAt: '2025-07-20T10:30:00Z'
      };
      
      if (orderNumber) {
        resolve(mockRequest);
      } else {
        reject(new Error('Purchase request not found'));
      }
    }, 400);
  });
};