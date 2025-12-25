'use client'

import { useState } from 'react'
import { chakaGhurao } from '../app/actions'

// ShomoyChaka component
export default function ShomoyChaka() {
  const [inputVal, setInputVal] = useState('')
  const [loading, setLoading] = useState(false)

  // handleKorun handles the submission
  const handleKorun = async () => {
    setLoading(true)
    // call server action
    await chakaGhurao(inputVal)
    setLoading(false)
    // refresh page?
    window.location.reload()
  }

  return (
    <div style={{ border: '2px dashed green', padding: '20px', margin: '20px' }}>
      <h2>Time Dial (Shomoy Chaka)</h2>
      <p>Enter Year (Roman) or Timestamp (Unix):</p>
      
      {/* Input field with weird styling */}
      <input 
        type="text" 
        value={inputVal}
        onChange={(e) => setInputVal(e.target.value)}
        style={{ 
            backgroundColor: '#333', 
            color: '#0f0', 
            padding: '10px', 
            fontSize: '1.2rem',
            border: 'none',
            borderBottom: '2px solid #0f0'
        }}
        placeholder="e.g. MMXXIV or 1700000000"
      />
      
      <button 
        onClick={handleKorun}
        disabled={loading}
        style={{
            marginLeft: '10px',
            padding: '10px 20px',
            backgroundColor: 'green',
            color: 'black',
            cursor: 'pointer',
            fontWeight: 'bold'
        }}
      >
        {loading ? 'Ghurchhe...' : 'JUMP'}
      </button>
    </div>
  )
}
