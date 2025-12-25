'use client'

import { useState } from 'react'

export default function UltaSearch({ onSearch }: { onSearch: (term: string) => void }) {
  const [query, setQuery] = useState('')

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setQuery(e.target.value)
  }

  const handleSearch = () => {
    // Logic: To search, you must type the query backwards.
    // So if user typed "olleh", we search for "hello".
    const realQuery = query.split('').reverse().join('')
    onSearch(realQuery)
  }

  return (
    <div style={{ border: '1px solid magenta', padding: '10px', marginTop: '20px' }}>
      <h3>Archive Search (Type Backwards)</h3>
      <input 
        type="text" 
        value={query} 
        onChange={handleChange}
        placeholder="e.g. nognol (london)"
        style={{ backgroundColor: '#222', color: 'magenta', padding: '5px' }}
      />
      <button onClick={handleSearch} style={{ marginLeft: '10px' }}>Search</button>
      <p style={{ fontSize: '0.8rem', color: '#666' }}>Query interpretation: {query.split('').reverse().join('')}</p>
    </div>
  )
}
