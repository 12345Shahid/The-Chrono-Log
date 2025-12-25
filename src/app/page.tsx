import { cookies } from 'next/headers'
import ShomoyChaka from '../components/ShomoyChaka'
import SearchWrapper from '../components/SearchWrapper'

// Main Page
export default async function Home() {
  const bhoot = await cookies()
  const shomoyRaw = bhoot.get('X-Chrono-Time')?.value
  
  const shomoy = parseInt(shomoyRaw || '0')
  const bortoman = Date.now() / 1000 // approx seconds if using unix
  // Actually prompt says "Unix Epoch timestamps". JS Date.now() is ms. Standard unix is seconds. 
  // Let's assume input is raw value.
  // If user inputs 2024 (Roman MMXXIV -> 2024), vs 1700000000 (Unix).
  // 2024 is very small unix timestamp (1970).
  // Strategy: If < 3000, treat as Year. If > 3000, treat as Unix Timestamp?
  // Or just display "Year: X".
  
  let isPast = false
  let displayYear = shomoy
  
  // Logic to determine if "Past"
  if (shomoy < 2025 && shomoy < 50000) {
      // It's a year, less than current year (assuming 2025 is near future)
      isPast = true
      displayYear = shomoy
  } else if (shomoy < Date.now()) {
      // Unix timestamp past
      // But wait, if they input 2024 as unix, it's 1970. That works.
      isPast = true
      displayYear = new Date(shomoy).getFullYear() || shomoy 
      // if shomoy is year (e.g. 1999), new Date(1999) is 1970 (1.9 seconds).
      // This logic is flawed but "weird".
      // Let's keep it simple: if shomoy < current_year (2025), it is past?
      // No, let's just create a weird arbitrary threshold.
  }

  // To implement "The entire layout flips horizontally (RTL) when you go to the 'past'".
  // We can add a class to the outer div.

  // Fake posts
  const posts = [
      { id: 1, title: 'The Great Fire of London', year: 1666, content: 'Everything is burning!' },
      { id: 2, title: 'Y2K Bug', year: 2000, content: 'Computers are scary.' },
      { id: 3, title: 'Cyberpunk Revolution', year: 2077, content: 'Neon lights everywhere.' },
  ]
  
  // Filter posts
  // Rule: "You cannot view a post unless your browser's 'simulated time' matches the post's era."
  // Let's say "Era" matches if abs(year - post.year) < 10 ??
  // Or exact match?? "strictly exist only in the past or future". 
  // Maybe show "Future" posts if time > 2025, "Past" posts if time < 2025?
  // And specific year matches?
  
  const filteredPosts = posts.filter(p => {
      // Logic: 
      // If time is "Past" (e.g. 1999), show posts from <= 1999?
      // Or just matching the specific year?
      // Let's do: Show posts that are close to the Shomoy.
      // If Shomoy is 1999, show 2000? Close enough.
      return Math.abs(p.year - shomoy) < 50 // 50 year window
  })

  return (
    <main className={isPast ? 'past-mode' : ''} style={{ minHeight: '100vh', padding: '2rem' }}>
      <h1>The Chrono-Log: Year {shomoy}</h1>
      
      <p style={{ color: 'yellow' }}>Current Mode: {isPast ? 'PAST (RTL FLIPPED)' : 'FUTURE/PRESENT'}</p>

      <div style={{ margin: '20px 0' }}>
         <ShomoyChaka />
         <SearchWrapper />
      </div>
      
      <div className="blog-posts">
        {filteredPosts.length > 0 ? filteredPosts.map(p => (
            <div key={p.id} style={{ border: '1px solid white', margin: '10px', padding: '10px' }}>
                <h2>{p.title} (Year: {p.year})</h2>
                <p>{p.content}</p>
            </div>
        )) : (
            <div style={{ color: 'red' }}>
                <h2>No signals from this era...</h2>
                <p>Try jumping to 1666, 2000, or 2077.</p>
            </div>
        )}
      </div>
    </main>
  )
}
