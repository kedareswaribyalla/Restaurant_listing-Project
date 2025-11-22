import React from 'react'
import { Restaurant } from '../types'
import RestaurantCard from './RestaurantCard'

export default function RestaurantList({ restaurants }: { restaurants: Restaurant[] }) {
  if (!restaurants.length) return <div>No restaurants found.</div>
  return (
    <div style={{ display: 'grid', gap: 12 }}>
      {restaurants.map(r => <RestaurantCard key={r._id || r.name} r={r} />)}
    </div>
  )
}
