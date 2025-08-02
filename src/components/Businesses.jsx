// Businesses.jsx

// imports
import React, { useState, useEffect } from 'react'

/**
 * Find businesses in the local area.
 * 
 * Fetch neighborhoods from the JSON file, and check if it contains the selected neighborhood. If a match is found, the places var is
 * set and the algorithm concludes. If there's no match, then Google Maps API's nearbySearch request is called to set the places var.
 * 
 * @param neighborhood The name of the locality; represents the cell on the map the user selects
 * @param location A latitude/longitude variable set by Google Maps API
 * @returns JSX of the businesses in the local area
 */
function Businesses({ neighborhood, location }) {

  /**
   * The places useState will have a JSON of businesses in the area to be displayed on the webpage. (See JSX return)
   * We'll find this data either through our own JSON database or through nearbySearch
   */
  const [places, setPlaces] = useState([])
  const [loading, setLoading] = useState(false) // For a loading screen effect
  
  // This useEffect function allows us to use React states. (neighborhood, location, places, loading, etc.)
  useEffect(() => {
    if (!location) return // If there's no location, cancel everything
    setLoading(true)      // loading...

    // Initialize the places service
    const service = new window.google.maps.places.PlacesService(document.createElement('div'))

    /**
     * Fetch businesses in local area either from our JSON database or nearbySearch
     * 
     * Most of the work is done here. First, the algorithm tries to find the neighborhood in our JSON database. If it is found there,
     * hit return and conclude the search. If it's not found, call nearbySearch
     * 
     * @void setPlaces will contain the results of the search. Either through our JSON or through nearbySearch
     */
    const fetchBusinesses = async() => {
        try {
            // // Fetch data from our JSON database
            // const res = await fetch('http://localhost:8000/Neighborhoods')
            // const data = await res.json()
            // console.log("Data from JSON database:", data)
            
            // // Check if the data contains this neighborhood
            // const match = data.find(obj => obj.neighborhood === neighborhood)
            if (false) {
                console.log("Object found:", neighborhood)
                setLoading(false) // not loading anymore

                // Algorithm concludes; results are set into places. Goes to JSX return
                setPlaces(match.results)
                return
            }

            // If the JSON search wasn't successful, clear setPlaces.
            setPlaces([])
            console.log("Neighborhood not found, running nearbySearch...")
            
            /**
             * Call nearbySearch and find places of a certain type and within a certain radius from the location
             * 
             * 
             */
            service.textSearch(
                {
                    // location: new window.google.maps.LatLng(location.lat, location.lng),
                    // radius: 2000, // meters
                    // type: 'restaurant', // you can change to 'cafe', 'store', etc.
                    query: `restaurants in ${neighborhood}, New York`,
                },
                async (results, status) => {
                    setLoading(false) // not loading anymore
                    if (status === window.google.maps.places.PlacesServiceStatus.OK) {

                        // Algorithm concludes; results set to places
                        setPlaces(results)
                        console.log("Results from textSearch: ", results)

                        // Post data to backend
                        // await fetch('http://localhost:8000/Neighborhoods', {
                        //     method: 'POST',
                        //     headers: { 'Content-Type': 'application/json' },
                        //     body: JSON.stringify({
                        //         neighborhood: neighborhood || 'Unknown',
                        //         results: results
                        //     })
                        // })
                        
                    } else {
                      console.error('Nearby search failed:', status)
                      setPlaces([])
                    }
                }
            )

        } catch (error) {
            console.log('Error fetching data', error)
        }
    }

    // Actually run the above code
    fetchBusinesses()

  }, [neighborhood, location])

  /**
   * JSX of businesses in the area to display on the page. Uses the places useState for data
   */
  return (
    <div className="max-w-3xl mx-auto mt-8 px-4">
      <h3 className="text-xl font-semibold mb-4">Nearby Restaurants</h3>

      {loading && <p className="text-gray-500 italic">Loading businesses...</p>}

      {!loading && places.length === 0 && (
        <p className="text-gray-500 italic">No businesses found in this area.</p>
      )}

      <ul className="space-y-4">
        {places.map((place) => (
          <li key={place.place_id} className="p-4 bg-white rounded-lg shadow-md">
            <h4 className="font-bold text-lg">{place.name}</h4>
            <p className="text-sm text-gray-600">{place.formatted_address}</p>
            {place.rating && (
              <p className="text-yellow-600 font-medium">⭐ {place.rating}</p>
            )}
          </li>
        ))}
      </ul>
    </div>
  )
}

export default Businesses
