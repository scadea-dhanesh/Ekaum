# BSLND Admin Web Panel

Separate React admin web application for managing BSLND content.

## Features

- ✅ Admin authentication
- ✅ Dashboard with management cards
- ✅ Full CRUD for Avdhan, Samagam, Patrika
- ✅ User management (view, edit, delete)
- ✅ Donations view
- ✅ Paath Forms view
- ✅ Calls existing backend API

## Setup

1. Install dependencies:
```bash
npm install
```

2. Configure API URL (optional):
Create `.env` file:
```
REACT_APP_API_URL=http://localhost:3000/api
```

3. Start the development server:
```bash
npm start
```

The app will open at `http://localhost:3000`

## Login Credentials

- **Email**: `admin@admin.com`
- **Password**: `Admin@123`

## Project Structure

```
admin-web/
├── src/
│   ├── components/
│   │   └── ProtectedRoute.js    # Route protection
│   ├── context/
│   │   └── AuthContext.js        # Authentication context
│   ├── pages/
│   │   ├── Login.js              # Login page
│   │   ├── Dashboard.js          # Admin dashboard
│   │   ├── AvdhanManage.js       # Avdhan list
│   │   ├── AvdhanForm.js         # Avdhan create/edit
│   │   ├── SamagamManage.js      # Samagam list
│   │   ├── SamagamForm.js        # Samagam create/edit
│   │   ├── PatrikaManage.js      # Patrika list
│   │   ├── PatrikaForm.js        # Patrika create/edit
│   │   ├── UsersManage.js        # Users management
│   │   ├── DonationsView.js       # Donations view
│   │   └── PaathFormsView.js      # Paath forms view
│   ├── services/
│   │   └── api.js                 # API service
│   ├── config.js                  # Configuration
│   ├── App.js                     # Main app with routing
│   └── index.js                   # Entry point
```

## API Endpoints Used

All endpoints call the existing backend at `http://localhost:3000/api`:

- `POST /api/auth/login` - Admin login
- `GET /api/auth/me` - Get current user
- `GET /api/admin/avdhan` - List Avdhan
- `POST /api/admin/avdhan` - Create Avdhan
- `PUT /api/admin/avdhan/:id` - Update Avdhan
- `DELETE /api/admin/avdhan/:id` - Delete Avdhan
- (Similar for Samagam, Patrika, Users, Donations, Paath Forms)

## Production Build

```bash
npm run build
```

This creates an optimized production build in the `build` folder.

## Notes

- Make sure the backend server is running on port 3000
- Admin user must be created in the database first
- CORS is enabled in the backend to allow requests from the admin web app

