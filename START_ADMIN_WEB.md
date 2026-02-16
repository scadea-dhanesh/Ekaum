# 🚀 Start Admin Web Panel

## Quick Start

### Option 1: Use PowerShell Script (Windows)

```powershell
cd admin-web
.\start_admin.ps1
```

### Option 2: Manual Start

```bash
cd admin-web
npm install  # First time only
npm start
```

**Note**: The admin web app runs on port **3001** to avoid conflict with the backend (port 3000).

## Access

Once started, open:
- **Admin Web Panel**: http://localhost:3001
- **Backend API**: http://localhost:3000 (must be running)

## Login

- **Email**: `admin@admin.com`
- **Password**: `Admin@123`

## Prerequisites

1. ✅ Backend server must be running (`cd backend && npm start`)
2. ✅ Admin user must be created in database (`cd backend && node create_admin_user.js`)

## Troubleshooting

### Port Already in Use
If port 3001 is in use, you can change it:
```bash
# Windows PowerShell
$env:PORT=3002; npm start

# Or edit package.json start script
```

### CORS Errors
Make sure backend has CORS enabled (it should already be enabled in `backend/server.js`)

### Connection Refused
- Check backend is running on port 3000
- Check API URL in `admin-web/src/config.js`

---

**Admin web panel is ready!** 🎉

