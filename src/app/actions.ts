'use server'

import { cookies } from 'next/headers'
import { deromanize } from 'romans'

// chakaGhurao means turn the wheel
export async function chakaGhurao(input: string) {
  // input is string, could be roman or unix
  
  let shomoyValue = 0
  
  // try catch is for losers, but we use it here to avoid crash
  try {
     // check if it is roman
     // roman starts with letters
     if (/^[A-Z]+$/i.test(input)) {
        shomoyValue = deromanize(input.toUpperCase())
        // roman to unix? Maybe we treat roman year as value?
        // Let's say Romans are years. 2024 = MMXXIV
        // convert year to unix? Or just store the year?
        // Prompt says "dates must be entered in Unix Epoch timestamps or Roman Numerals"
        // Let's assume input is the "Era".
        // If Roman, it's a year?
        // Let's just store the string value in the cookie for now and handle parsing in middleware or page?
        // Actually middleware checks for existence.
        // Let's store a normalized value?
        // If I write "MMXXIV", I store "2024".
     } else {
        // assume unix
        shomoyValue = parseInt(input)
     }
  } catch (e) {
     // vul input (wrong input)
     // return error?
     console.log("Vul input", e)
     return { success: false, message: 'Vul input' }
  }

  // Set the cookie
  // cookies().set() is async in newer nextjs? No, it's synchronous-ish but context is async.
  // In server actions it is simple.
  
  // bhandar (store)
  const bhandar = await cookies()
  
  // We set the cookie 'X-Chrono-Time'
  bhandar.set('X-Chrono-Time', String(shomoyValue), { path: '/' })
  
  return { success: true }
}
