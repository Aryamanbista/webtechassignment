import { useState, useEffect } from 'react';
import { stores, getStoresByDistance, filterStores, getTodayHours, formatTime, featureLabels } from '../data/stores';
import './StoreLocator.css';

const StoreLocator = () => {
  const [storeList, setStoreList] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [userLocation, setUserLocation] = useState(null);
  const [selectedStore, setSelectedStore] = useState(null);
  const [filters, setFilters] = useState({ openNow: false, wheelchairAccessible: false, freeParking: false });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    // Initialize with default Seattle location
    const defaultLat = 47.6062, defaultLng = -122.3321;
    const sorted = getStoresByDistance(defaultLat, defaultLng);
    setStoreList(sorted);
    setSelectedStore(sorted[0]);
  }, []);

  const handleUseLocation = () => {
    setLoading(true);
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          setUserLocation({ lat: latitude, lng: longitude });
          const sorted = getStoresByDistance(latitude, longitude);
          setStoreList(sorted);
          setSelectedStore(sorted[0]);
          setLoading(false);
        },
        () => {
          alert('Unable to get your location. Please enter a zip code.');
          setLoading(false);
        }
      );
    }
  };

  const handleFilterChange = (filterName) => {
    const newFilters = { ...filters, [filterName]: !filters[filterName] };
    setFilters(newFilters);
    const filtered = filterStores(storeList, newFilters);
    if (filtered.length > 0 && !filtered.includes(selectedStore)) {
      setSelectedStore(filtered[0]);
    }
  };

  const displayedStores = filterStores(storeList, filters);

  return (
    <div className="store-locator-page">
      <div className="locator-sidebar">
        <h1>Find a Showroom</h1>
        
        <div className="search-box">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="18" height="18">
            <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
          </svg>
          <input type="text" placeholder="Enter zip code or city" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} />
        </div>

        <button className="location-btn btn btn-outline w-full" onClick={handleUseLocation} disabled={loading}>
          <span className="location-icon">📍</span>
          {loading ? 'Getting location...' : 'Use my location'}
        </button>

        <div className="filter-tags">
          {Object.entries(featureLabels).map(([key, label]) => (
            <button key={key} className={`filter-tag ${filters[key === 'wheelchairAccessible' ? 'wheelchairAccessible' : key === 'freeParking' ? 'freeParking' : 'openNow'] ? 'active' : ''}`}
              onClick={() => handleFilterChange(key === 'wheelchairAccessible' ? 'wheelchairAccessible' : key === 'freeParking' ? 'freeParking' : 'openNow')}>
              {label}
            </button>
          ))}
          <button className={`filter-tag ${filters.openNow ? 'active' : ''}`} onClick={() => handleFilterChange('openNow')}>Open Now</button>
        </div>

        <p className="stores-count">{displayedStores.length} LOCATIONS NEARBY</p>

        <div className="stores-list">
          {displayedStores.map(store => {
            const hours = getTodayHours(store);
            const isSelected = selectedStore?.id === store.id;
            
            return (
              <div key={store.id} className={`store-card ${isSelected ? 'selected' : ''}`} onClick={() => setSelectedStore(store)}>
                <div className="store-header">
                  <h3>{store.name}</h3>
                  <span className="distance-badge">{store.distance?.toFixed(1)} mi</span>
                </div>
                <p className="store-address">{store.address}, {store.city}, {store.state} {store.zipCode}</p>
                <p className={`store-status ${store.currentlyOpen ? 'open' : 'closed'}`}>
                  {store.currentlyOpen ? 'Open' : 'Closed'}
                  <span className="store-hours">
                    {store.currentlyOpen ? ` • Closes ${formatTime(hours.close)}` : hours.open ? ` • Opens ${formatTime(hours.open)}` : ''}
                  </span>
                </p>
                {isSelected && (
                  <div className="store-actions">
                    <button className="btn btn-primary w-full">View Details</button>
                    <button className="btn btn-icon">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="20" height="20">
                        <polygon points="3 11 22 2 13 21 11 13 3 11"/>
                      </svg>
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Map Placeholder */}
      <div className="map-container">
        <div className="map-placeholder">
          {/* CSS-based map visualization */}
          <div className="map-grid">
            {displayedStores.map((store, i) => (
              <div key={store.id} className={`map-marker ${selectedStore?.id === store.id ? 'active' : ''}`}
                style={{ top: `${20 + i * 25}%`, left: `${30 + (i % 3) * 20}%` }} onClick={() => setSelectedStore(store)}>
                <div className="marker-icon">📍</div>
                {selectedStore?.id === store.id && <div className="marker-label">{store.name.split(' ')[0]}</div>}
              </div>
            ))}
          </div>
          <div className="map-controls">
            <button className="map-zoom">+</button>
            <button className="map-zoom">−</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StoreLocator;
