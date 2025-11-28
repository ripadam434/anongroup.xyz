# GroupHub - Comprehensive Group Website

A professional, fully-featured group website built with vanilla HTML, CSS, and JavaScript. Includes an integrated e-commerce store, team application system, and admin dashboard with Discord OAuth2 integration.

## Features

### Main Website Pages
- **Homepage**: Hero section with feature highlights and call-to-action buttons
- **Services**: Showcase of 6 professional services with detailed descriptions
- **E-Commerce Store**: Full product catalog with search, filtering, and shopping cart
- **Team Application**: Form for users to apply to join the team
- **About**: Company information, mission, values, and contact details
- **Admin Dashboard**: Secure admin panel for managing applications and orders

### E-Commerce Functionality
- Product catalog with 8 sample products across multiple categories
- Advanced search and category filtering
- Shopping cart with add/remove/update quantity
- Checkout process with billing information
- Multiple payment methods (PayPal, Credit Card, Bank Transfer)
- Order tracking and history
- Tax calculation (10% default)

### Team Application System
- Application form with validation
- Fields: User ID, Full Name, Email, Discord ID, Application Reason, Experience
- Application status tracking (Pending, Accepted, Rejected)
- Admin review interface with detailed application view
- Accept/Reject/Delete actions

### Admin Dashboard
- Secure login with password protection (default: admin123)
- Applications Management: View, accept, reject, and delete applications
- Orders Management: View all customer orders and details
- Products Management: Add and delete products
- Settings: Configure Discord webhook URL and change admin password
- Discord OAuth2 Integration: Automatic notifications when applications are accepted/rejected

## Design & Styling

**Color Scheme:**
- Primary Blue: #2563EB
- Secondary Green: #10B981
- Accent Orange: #F59E0B
- Background Light: #F8FAFC
- Text Dark: #1E293B
- Error Red: #EF4444

**Typography:**
- Font Family: Inter, Poppins, system fonts
- Responsive sizing for all devices
- Professional card-based layout
- 20px base spacing
- 8px border radius

**Responsive Design:**
- Mobile-first approach
- Breakpoints: 480px, 768px
- Optimized for all screen sizes
- Touch-friendly buttons and forms

## File Structure

```
group_website/
├── index.html          # Main HTML file with all pages and modals
├── styles.css          # Comprehensive CSS styling
├── script.js           # Vanilla JavaScript functionality
└── README.md           # This file
```

## How to Use

### Running the Website
1. Open the project directory in a terminal
2. Run a simple HTTP server:
   ```bash
   python3 -m http.server 8000
   ```
3. Open your browser and navigate to `http://localhost:8000`

### Admin Access
1. Navigate to the Admin section
2. Click "Login"
3. Enter the admin password: `admin123`
4. Access the admin dashboard to manage applications, orders, and products

### Adding Products
1. Login to admin dashboard
2. Go to "Products" tab
3. Click "Add New Product"
4. Fill in product details (name, description, price, category, stock)
5. Click "Add Product"

### Managing Applications
1. Login to admin dashboard
2. Go to "Applications" tab
3. View pending applications
4. Click "View Details" for full application information
5. Accept or Reject applications
6. Accepted applicants receive Discord notifications (if webhook configured)

### Configuring Discord Webhook
1. Login to admin dashboard
2. Go to "Settings" tab
3. Enter your Discord webhook URL
4. Click "Save"
5. Applications will now send Discord notifications when accepted/rejected

## Data Storage

All data is stored in the browser's localStorage:
- **Products**: Catalog with pricing and stock
- **Cart**: Shopping cart items
- **Applications**: Team applications with status
- **Orders**: Completed orders with customer information
- **Admin Settings**: Password and Discord webhook configuration

Data persists across browser sessions but is local to each device.

## Features Breakdown

### Navigation
- Sticky header with smooth navigation
- Active page indicator
- Responsive mobile menu
- Quick access to all sections

### Product Management
- 8 sample products included
- Categories: Software, Consulting, Templates, Training
- Stock tracking
- Price display in USD
- Add to cart with quantity selection

### Shopping Cart
- Real-time cart updates
- Item quantity adjustment
- Remove items
- Automatic tax calculation
- Clear cart option

### Checkout
- Billing information form
- Multiple payment options
- Order summary
- Order confirmation with order ID

### Application System
- Form validation
- Success confirmation message
- Application status tracking
- Admin review interface
- Accept/Reject/Delete actions

### Admin Dashboard
- Tabbed interface (Applications, Orders, Products, Settings)
- Secure login
- Application detail modal
- Order list with customer information
- Product management
- Discord webhook configuration

## Customization

### Changing Admin Password
1. Login to admin dashboard
2. Go to Settings tab
3. Enter new password
4. Click "Change Password"

### Modifying Products
Edit the default products in `script.js` in the `initializeData()` function.

### Changing Colors
Update CSS variables in `styles.css`:
```css
:root {
    --primary-blue: #2563EB;
    --secondary-green: #10B981;
    --accent-orange: #F59E0B;
    /* ... other colors ... */
}
```

### Adding Discord Notifications
Configure the Discord webhook URL in admin settings. The system will automatically send notifications when applications are accepted or rejected.

## Browser Compatibility

- Chrome/Chromium (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Notes

- All data is stored locally in the browser
- For production use, implement a backend database
- Discord webhook requires valid Discord server and webhook URL
- Default admin password should be changed immediately
- Cart and orders are cleared when browser cache is cleared

## Future Enhancements

- Backend API integration
- Database storage
- User authentication system
- Email notifications
- Payment gateway integration
- Advanced analytics
- Inventory management
- Customer accounts

## License

This project is provided as-is for use by the GroupHub organization.

## Support

For questions or issues, please contact: info@grouphub.com
