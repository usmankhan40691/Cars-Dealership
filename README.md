# Elite Motors — Full Stack Car Dealership

A production-ready full-stack car dealership platform built with **React 19 + TypeScript** frontend and **Django + DRF** backend.

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 19, TypeScript, Tailwind CSS, Framer Motion, Axios |
| Backend | Django 4.2, Django REST Framework, JWT Auth |
| Database | SQLite (dev) / PostgreSQL (prod) |
| Auth | JWT (access + refresh tokens) |

## Features

- 🚗 Full car inventory with filters (brand, category, price, fuel, transmission)
- 🔐 JWT authentication (signup, login, logout, profile)
- 🛒 Cart system synced with backend
- ❤️ Favorites / wishlist
- 📦 Order management with checkout
- 📅 Test drive booking system
- ⭐ Reviews & ratings
- 📬 Contact form
- 🌙 Dark mode
- 📱 Fully responsive

---

## Quick Start

### Backend Setup

```bash
cd backend

# Create virtual environment
python -m venv venv
source venv/bin/activate        # Windows: venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Copy env file
cp .env.example .env
# Edit .env with your settings

# Run migrations
python manage.py makemigrations users cars cart favorites orders bookings reviews contact
python manage.py migrate

# Create superuser (for Django Admin)
python manage.py createsuperuser

# Start backend server
python manage.py runserver
```

Backend runs at: **http://localhost:8000**  
Django Admin: **http://localhost:8000/admin**

### Frontend Setup

```bash
# From project root
npm install

# Start dev server
npm run dev
```

Frontend runs at: **http://localhost:5173**

---

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register/` | Register new user |
| POST | `/api/auth/login/` | Login (returns JWT) |
| POST | `/api/auth/logout/` | Logout (blacklist token) |
| GET/PATCH | `/api/auth/profile/` | Get/update profile |
| GET | `/api/cars/` | List cars (with filters) |
| GET | `/api/cars/{id}/` | Car details |
| GET | `/api/cars/featured/` | Featured cars |
| GET | `/api/cars/categories/` | All categories |
| GET | `/api/cart/` | Get user cart |
| POST | `/api/cart/add/` | Add to cart |
| PUT | `/api/cart/update/{id}/` | Update quantity |
| DELETE | `/api/cart/remove/{id}/` | Remove item |
| GET | `/api/favorites/` | List favorites |
| POST | `/api/favorites/add/` | Add favorite |
| DELETE | `/api/favorites/remove/{car_id}/` | Remove favorite |
| GET | `/api/orders/` | List orders |
| POST | `/api/orders/create/` | Create order from cart |
| GET | `/api/bookings/` | List bookings |
| POST | `/api/bookings/create/` | Create booking |
| GET | `/api/reviews/cars/{id}/` | Car reviews |
| POST | `/api/reviews/cars/{id}/create/` | Add review |
| POST | `/api/contact/` | Submit contact message |

---

## Adding Cars via Django Admin

1. Go to `http://localhost:8000/admin`
2. Login with your superuser credentials
3. Create **Categories** first (e.g., SUV, Sedan, Hatchback, Electric)
4. Add **Cars** with images, specs, and mark some as `is_featured = True`

---

## Environment Variables

### Backend (`backend/.env`)
```
SECRET_KEY=your-secret-key
DEBUG=True
ALLOWED_HOSTS=localhost,127.0.0.1
```

### Frontend (`.env`)
```
VITE_API_URL=http://localhost:8000/api
```

---

## Production Deployment

```bash
# Backend
export DJANGO_SETTINGS_MODULE=core.settings_production
python manage.py collectstatic
python manage.py migrate
gunicorn core.wsgi:application

# Frontend
npm run build
# Serve dist/ with nginx or any static host
```
