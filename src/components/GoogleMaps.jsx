import React, { useState, useCallback } from 'react'
import {
  GoogleMap,
  Marker,
  InfoWindow,
  useJsApiLoader,
} from '@react-google-maps/api'

const containerStyle = {
  width: '100%',
  height: '400px',
}

const initialCenter = {
  lat: 40.7128, // NYC
  lng: -74.0060,
}

function GoogleMaps({ onNeighborhoodSelect, onLocationSelect }) {
  const { isLoaded } = useJsApiLoader({
    id: 'google-map-script',
    googleMapsApiKey: import.meta.env.VITE_GOOGLE_MAPS_API_KEY, // ← Make sure Geocoding API is enabled!
    libraries: ['places'],
  })

  const [map, setMap] = useState(null)
  const [clickPosition, setClickPosition] = useState(null)
  const [neighborhood, setNeighborhood] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  const onMapClick = useCallback((e) => {
    const latLng = {
      lat: e.latLng.lat(),
      lng: e.latLng.lng(),
    }

    setClickPosition(latLng)
    setNeighborhood('')
    setIsLoading(true)
    
    // Updating onLocationSelect to be the latitude longitude position
    if (onLocationSelect) {
      onLocationSelect(latLng)
    }

    const geocoder = new window.google.maps.Geocoder()

    geocoder.geocode({ location: latLng }, (results, status) => {
      setIsLoading(false)

      if (status === 'OK' && results.length > 0) {
        const components = results[0].address_components
        
        const match =
          components.find(comp => comp.types.includes('neighborhood')) ||
          components.find(comp => comp.types.includes('sublocality_level_1')) ||
          components.find(comp => comp.types.includes('locality')) ||
          components.find(comp => comp.types.includes('administrative_area_level_3')) ||
          components.find(comp => comp.types.includes('administrative_area_level_2')) ||
          components.find(comp => comp.types.includes('postal_code'))
        
        const name = match?.long_name || 'Unknown area'

        setNeighborhood(name)
        onNeighborhoodSelect(name)
      } else {
        console.error('Geocoder failed:', status)
        
        setNeighborhood('Location not found')
        onNeighborhoodSelect(null)
      }
    })
  }, [onNeighborhoodSelect, onLocationSelect])

  const onLoad = useCallback((mapInstance) => {
    mapInstance.setZoom(12)
    mapInstance.setCenter(initialCenter)
    setMap(mapInstance)
  }, [])

  const onUnmount = useCallback(() => {
    setMap(null)
  }, [])

  return isLoaded ? (
    <GoogleMap
      mapContainerStyle={containerStyle}
      center={initialCenter}
      zoom={12}
      onClick={onMapClick}
      onLoad={onLoad}
      onUnmount={onUnmount}
    >
      {clickPosition && (
        <>
          <Marker position={clickPosition} />
          <InfoWindow position={clickPosition}>
            <div>
              {isLoading ? (
                <span>Looking up location...</span>
              ) : (
                <>
                  <strong>{neighborhood}</strong><br />
                  Lat: {clickPosition.lat.toFixed(5)}<br />
                  Lng: {clickPosition.lng.toFixed(5)}
                </>
              )}
            </div>
          </InfoWindow>
        </>
      )}
    </GoogleMap>
  ) : (
    <div>Loading map…</div>
  )
}

export default React.memo(GoogleMaps)
