'use client'

import UltaSearch from './UltaSearch'

export default function SearchWrapper() {
  const handleSearch = (term: string) => {
    alert(`Searching for: ${term}`)
  }

  return <UltaSearch onSearch={handleSearch} />
}
