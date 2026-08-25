# The Chrono-Log (Time-Traveling Blog)

**The Chrono-Log** is a time-traveling blog platform built with **Next.js 16**. It enforces strict temporal causality, ensuring that content is only accessible when the user's browser is synchronized with the specific era of the post.

## 🎯 Purpose
To demonstrate deep Next.js Edge Middleware logic, Server Actions, Server-Side cookie manipulation, and creative algorithmic layout manipulation based on state constraints.

## 📸 Architecture & Workflow

```mermaid
flowchart TD
    subgraph Client [Next.js App Router]
        Wheel["Time Dial (Shomoy Chaka)"]
        Search["Backward Search Engine"]
        Posts["Temporal Blog Posts"]
    end
    
    subgraph Edge [Next.js Edge Runtime]
        MW["Middleware Interceptor"]
        Paradox["Time Paradox Router"]
    end
    
    subgraph Server [Next.js Server Actions]
        Action["chakaGhurao()"]
    end
    
    Client -->|"HTTP Request"| MW
    MW -->|Has valid X-Chrono-Time?| Posts
    MW -->|Missing temporal cookie!| Paradox
    Wheel -->|"Submit Era (Roman/Unix)"| Action
    Action -->|"Set Cookie: X-Chrono-Time"| Client
```

## ✨ Features

- **Temporal Middleware**: Custom Next.js Edge middleware intercepts every request to verify the `X-Chrono-Time` cookie. Unauthorized temporal jumps result in a stealthy redirection to the Time Paradox page.
- **Time Dial (Shomoy Chaka)**: A specialized interface utilizing Server Actions to mutate temporal cookies securely. Allows users to manipulate their temporal coordinates using Unix timestamps or Roman Numerals.
- **Dynamic Eras**:
  - **Past Mode**: When navigating to years prior to 2025, the application algorithms forcibly render in a unique Right-to-Left (RTL) layout to simulate retrograde temporal flow.
  - **Future/Present Mode**: Standard linear time visualization.
- **Backward Search**: To retrieve archival data, queries must be inverted (e.g., "History" becomes "yrotsiH") at the component level.

> [!NOTE]
> *Code Style Note: You may occasionally notice unconventional or non-English variable naming conventions (e.g., `chakaGhurao`, `ShomoyChaka`, `bhoot`) throughout my repositories. This is an intentional stylistic experiment—a personal signature that adds a layer of character to the underlying robust logic.*

## ⚙️ Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: Custom CSS (No frameworks), utilizing `Creepster` and `Vt323` fonts for aesthetic distinctiveness.
- **Utilities**: `romans` for numeral conversion.

## 🚀 Getting Started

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

## 📜 License
MIT License
