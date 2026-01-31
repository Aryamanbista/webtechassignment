// Mock store location data
export const stores = [
  {
    id: 1,
    name: 'Downtown Modern Furniture',
    address: '123 Maple Ave',
    city: 'Seattle',
    state: 'WA',
    zipCode: '98104',
    phone: '(206) 555-0123',
    email: 'downtown@furnihome.com',
    coordinates: {
      lat: 47.6062,
      lng: -122.3321
    },
    hours: {
      monday: { open: '10:00', close: '21:00' },
      tuesday: { open: '10:00', close: '21:00' },
      wednesday: { open: '10:00', close: '21:00' },
      thursday: { open: '10:00', close: '21:00' },
      friday: { open: '10:00', close: '21:00' },
      saturday: { open: '09:00', close: '21:00' },
      sunday: { open: '11:00', close: '18:00' }
    },
    features: ['wheelchairAccessible', 'freeParking', 'designConsultation'],
    isOpen: true
  },
  {
    id: 2,
    name: 'Westside Showroom',
    address: '4509 Westlake Ave N',
    city: 'Seattle',
    state: 'WA',
    zipCode: '98109',
    phone: '(206) 555-0456',
    email: 'westside@furnihome.com',
    coordinates: {
      lat: 47.6489,
      lng: -122.3426
    },
    hours: {
      monday: { open: '10:00', close: '20:00' },
      tuesday: { open: '10:00', close: '20:00' },
      wednesday: { open: '10:00', close: '20:00' },
      thursday: { open: '10:00', close: '20:00' },
      friday: { open: '10:00', close: '20:00' },
      saturday: { open: '09:00', close: '20:00' },
      sunday: { open: '11:00', close: '18:00' }
    },
    features: ['wheelchairAccessible', 'freeParking'],
    isOpen: true
  },
  {
    id: 3,
    name: 'North Hills Gallery',
    address: '892 NE Northgate Way',
    city: 'Seattle',
    state: 'WA',
    zipCode: '98125',
    phone: '(206) 555-0789',
    email: 'northhills@furnihome.com',
    coordinates: {
      lat: 47.7076,
      lng: -122.3231
    },
    hours: {
      monday: { open: '10:00', close: '19:00' },
      tuesday: { open: '10:00', close: '19:00' },
      wednesday: { open: '10:00', close: '19:00' },
      thursday: { open: '10:00', close: '19:00' },
      friday: { open: '10:00', close: '19:00' },
      saturday: { open: '10:00', close: '19:00' },
      sunday: { open: null, close: null }
    },
    features: ['wheelchairAccessible', 'designConsultation'],
    isOpen: false
  },
  {
    id: 4,
    name: 'Capitol Hill Studio',
    address: '1122 E Pike St',
    city: 'Seattle',
    state: 'WA',
    zipCode: '98122',
    phone: '(206) 555-0321',
    email: 'capitolhill@furnihome.com',
    coordinates: {
      lat: 47.6143,
      lng: -122.3176
    },
    hours: {
      monday: { open: '11:00', close: '19:00' },
      tuesday: { open: '11:00', close: '19:00' },
      wednesday: { open: '11:00', close: '19:00' },
      thursday: { open: '11:00', close: '19:00' },
      friday: { open: '11:00', close: '20:00' },
      saturday: { open: '10:00', close: '20:00' },
      sunday: { open: '12:00', close: '17:00' }
    },
    features: ['freeParking'],
    isOpen: true
  },
  {
    id: 5,
    name: 'Bellevue Square',
    address: '500 Bellevue Square',
    city: 'Bellevue',
    state: 'WA',
    zipCode: '98004',
    phone: '(425) 555-0111',
    email: 'bellevue@furnihome.com',
    coordinates: {
      lat: 47.6168,
      lng: -122.2045
    },
    hours: {
      monday: { open: '10:00', close: '21:00' },
      tuesday: { open: '10:00', close: '21:00' },
      wednesday: { open: '10:00', close: '21:00' },
      thursday: { open: '10:00', close: '21:00' },
      friday: { open: '10:00', close: '21:00' },
      saturday: { open: '10:00', close: '21:00' },
      sunday: { open: '11:00', close: '19:00' }
    },
    features: ['wheelchairAccessible', 'freeParking', 'designConsultation'],
    isOpen: true
  }
];

// Feature labels
export const featureLabels = {
  wheelchairAccessible: 'Wheelchair Accessible',
  freeParking: 'Free Parking',
  designConsultation: 'Design Consultation'
};

// Calculate distance using Haversine formula
export const calculateDistance = (lat1, lon1, lat2, lon2) => {
  const R = 3959; // Earth's radius in miles
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLon = (lon2 - lon1) * Math.PI / 180;
  const a = 
    Math.sin(dLat/2) * Math.sin(dLat/2) +
    Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * 
    Math.sin(dLon/2) * Math.sin(dLon/2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
  return R * c;
};

// Get current day's hours
export const getTodayHours = (store) => {
  const days = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'];
  const today = days[new Date().getDay()];
  return store.hours[today];
};

// Check if store is currently open
export const isStoreOpen = (store) => {
  const hours = getTodayHours(store);
  if (!hours.open || !hours.close) return false;
  
  const now = new Date();
  const currentTime = now.getHours() * 60 + now.getMinutes();
  
  const [openHour, openMin] = hours.open.split(':').map(Number);
  const [closeHour, closeMin] = hours.close.split(':').map(Number);
  
  const openTime = openHour * 60 + openMin;
  const closeTime = closeHour * 60 + closeMin;
  
  return currentTime >= openTime && currentTime < closeTime;
};

// Format time for display
export const formatTime = (time24) => {
  if (!time24) return 'Closed';
  const [hours, minutes] = time24.split(':').map(Number);
  const period = hours >= 12 ? 'PM' : 'AM';
  const hours12 = hours % 12 || 12;
  return `${hours12}:${minutes.toString().padStart(2, '0')} ${period}`;
};

// Get stores sorted by distance
export const getStoresByDistance = (userLat, userLng) => {
  return stores.map(store => ({
    ...store,
    distance: calculateDistance(userLat, userLng, store.coordinates.lat, store.coordinates.lng),
    currentlyOpen: isStoreOpen(store)
  })).sort((a, b) => a.distance - b.distance);
};

// Filter stores by features
export const filterStores = (storeList, filters) => {
  return storeList.filter(store => {
    if (filters.openNow && !store.currentlyOpen) return false;
    if (filters.wheelchairAccessible && !store.features.includes('wheelchairAccessible')) return false;
    if (filters.freeParking && !store.features.includes('freeParking')) return false;
    return true;
  });
};
