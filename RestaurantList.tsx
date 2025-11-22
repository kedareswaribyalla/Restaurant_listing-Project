import React from 'react'
import { Restaurant } from '../types'

export default function RestaurantCard({ r }: { r: Restaurant }) {
  return (
    <div style={{ border: '1px solid #ddd', padding: 12, borderRadius: 8 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between' }}>
        <strong>{r.name}</strong>
        <span>{(r.rating ?? 4.0).toFixed(1)} </span>
      </div>
      <div style={{ color: '#666' }}>{r.cuisine} • {r.location}</div>
      <div style={{ marginTop: 8 }}>{r.description}</div>
    </div>
  )
}
