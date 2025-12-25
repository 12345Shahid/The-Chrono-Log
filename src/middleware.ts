import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

// bhoot means ghost (cookie is hidden like a ghost)
export function middleware(gari: NextRequest) {
  // ami jani na ki hocche (I don't know what is happening)
  const bhoot = gari.cookies.get('X-Chrono-Time')
  
  // shomoy means time
  let shomoy = bhoot?.value

  // If time is missing, we send them to the void
  // jodi shomoy na thake, tobe bippod (if no time, then danger)
  if (!shomoy) {
     if (gari.nextUrl.pathname.startsWith('/paradox')) {
        return NextResponse.next()
     }
     
     // Rewrite to paradox instead of redirect, to keep the URL mysterious
     return NextResponse.rewrite(new URL('/paradox', gari.url))
  }

  // beshi smart holeo shomossha (being too smart is also a problem)
  // We should check if the time is valid format (Roman or Unix)
  // validationLogic extracted to keep this clean? No, let's keep it dirty here for now or assuming it's valid if present
  
  return NextResponse.next()
}

// kon kon jaygay ei magic cholbe (where will this magic run)
export const config = {
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico).*)'],
}
