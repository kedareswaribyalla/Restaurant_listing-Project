import React, { useEffect, useState } from 'react'
import { fetchRestaurants, addRestaurant } from './api'
import { Restaurant } from './types'
import RestaurantList from './components/RestaurantList'

const cuisines = ['All', 'Indian', 'Italian', 'Japanese', 'Healthy', 'Fast Food']

export default function App() {
  const [restaurants, setRestaurants] = useState<Restaurant[]>([])
  const [q, setQ] = useState('')
  const [cuisine, setCuisine] = useState('All')
  const [loading, setLoading] = useState(false)

  async function load() {
    try {
      setLoading(true)
      const data = await fetchRestaurants(q, cuisine)
      setRestaurants(data)
    } catch (err) {
      console.error('Failed to load restaurants', err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { load() }, [q, cuisine])

  async function handleAdd(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = new FormData(e.currentTarget)
    const payload: Restaurant = {
      name: (form.get('name') as string) || 'New',
      cuisine: (form.get('cuisine') as string) || 'Indian',
      rating: Number(form.get('rating')) || 4,
      location: (form.get('location') as string) || '',
      description: (form.get('description') as string) || ''
    }
    try {
      await addRestaurant(payload)
      e.currentTarget.reset()
      load()
    } catch (err) {
      console.error('Failed to add', err)
    }
  }

  return (
    <div style={{ padding: 20, fontFamily: 'Inter, system-ui, sans-serif' }}>
      <h1>Restaurant Listing</h1>

      <div style={{ display: 'flex', gap: 12, marginBottom: 12 }}>
        <input placeholder="Search restaurants..." value={q} onChange={e => setQ(e.target.value)} />
        <select value={cuisine} onChange={e => setCuisine(e.target.value)}>
          {cuisines.map(c => <option key={c} value={c}>{c}</option>)}
        </select>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 320px', gap: 20 }}>
        <div>
          <h2>Results {loading ? '— loading...' : `(${restaurants.length})`}</h2>
          <RestaurantList restaurants={restaurants} />
        </div>

        <aside style={{ border: '1px solid #eee', padding: 12, borderRadius: 8 }}>
          <h3>Add Restaurant</h3>
          <form onSubmit={handleAdd}>
            <div><input name="name" placeholder="Name" required /></div>
            <div><input name="cuisine" placeholder="Cuisine" required /></div>
            <div><input name="rating" placeholder="Rating" type="number" step="0.1" /></div>
            <div><input name="location" placeholder="Location" /></div>
            <div><textarea name="description" placeholder="Description" /></div>
            <div><button type="submit">Add</button></div>
          </form>
        </aside>
      </div>
    </div>
  )
}
