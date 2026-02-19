# E-Commerce Application - Quick Start

## How to Run

### Method 1: Direct Browser Access (Easiest)
1. Navigate to the project folder
2. Double-click `index.html`
3. The application will open in your default browser

### Method 2: VS Code Live Server
1. Install "Live Server" extension in VS Code
2. Right-click `index.html`
3. Select "Open with Live Server"

### Method 3: Python HTTP Server
```bash
cd "c:\Training Projects\Authentication UI(loginregister+validation)"
python -m http.server 8000
```
Then open: http://localhost:8000

### Method 4: Node.js HTTP Server
```bash
npx http-server
```

## Usage Flow
1. Register a new account (username, email, password)
2. Login with credentials
3. Browse products and use filters
4. Add items to cart
5. Manage cart (quantity, remove items)
6. Checkout or logout

## Features
✅ Authentication with validation
✅ Product filtering & search
✅ Shopping cart with localStorage
✅ Responsive design
✅ Session persistence
