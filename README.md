# The Chrono-Log

**The Chrono-Log** is a time-traveling blog platform built with **Next.js 16**. It enforces strict temporal causality, ensuring that content is only accessible when the user's browser is synchronized with the specific era of the post.

## Features

- **Temporal Middleware**: Custom middleware intercepts every request to verify the `X-Chrono-Time` cookie. Unauthorized temporal jumps result in a redirection to the Time Paradox page.
- **Time Dial (Shomoy Chaka)**: A specialized interface allowing users to manipulate their temporal coordinates using Unix timestamps or Roman Numerals.
- **Dynamic Eras**:
  - **Past Mode**: When navigating to years prior to 2025, the application renders in a unique Right-to-Left (RTL) layout to simulate retrograde temporal flow.
  - **Future/Present Mode**: Standard linear time visualization.
- **Backward Search**: To retrieve archival data, queries must be inverted (e.g., "History" becomes "yrotsiH").
- **Server-Side Temporal State**: Utilizes Next.js Server Actions to mutate temporal cookies securely.

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: Custom CSS (No frameworks), utilizing `Creepster` and `Vt323` fonts for aesthetic distinctiveness.
- **Utilities**: `romans` for numeral conversion.

## Getting Started

1.  **Clone the repository**:
    ```bash
    git clone https://github.com/12345Shahid/The-Chrono-Log.git
    cd The-Chrono-Log
    ```

2.  **Install dependencies**:
    ```bash
    npm install
    ```

3.  **Run the development server**:
    ```bash
    npm run dev
    ```

4.  **Open the portal**:
    Navigate to [http://localhost:3000](http://localhost:3000). You will likely encounter a Time Paradox immediately. Use the Time Dial to synchronize your era.

## License

MIT
