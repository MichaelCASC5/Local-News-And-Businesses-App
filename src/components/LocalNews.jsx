import { GoogleMap } from "@react-google-maps/api"
import React, { useState } from "react"
import GoogleMaps from "./GoogleMaps"
import NewsListings from "./NewsListings"
import Businesses from "./Businesses"

const LocalNews = () => {
  const [selectedNeighborhood, setSelectedNeighborhood] = useState(null)
  const [selectedLocation, setSelectedLocation] = useState(null)

  console.log('Selected neighborhood: ', selectedNeighborhood)
  
  return (
    <>
      <h1>Local News</h1>
      <GoogleMaps onNeighborhoodSelect={setSelectedNeighborhood} onLocationSelect={setSelectedLocation}/>
      <NewsListings neighborhood={selectedNeighborhood}/>
      <Businesses neighborhood={selectedNeighborhood} location={selectedLocation}/>
    </>
  )
}

export default LocalNews
