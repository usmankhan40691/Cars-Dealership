# Implementation Plan: Fullstack Car Dealership Upgrade

## Overview

This implementation plan transforms the existing React-based car dealership frontend into a full-stack application with a Django REST Framework backend. The plan follows a logical progression: backend infrastructure → data models → API layer → frontend integration → authentication → features → testing → deployment.

The backend uses Django + Django REST Framework with PostgreSQL for data persistence and JWT for authentication. The frontend uses React 19 + TypeScript with Axios for API communication. All tasks build incrementally, with checkpoints to validate progress.

## Tasks

### Phase 1: Backend Foundation

- [x] 1. Initialize Django project and configure development environment
  - Create Django project structure with `django-admin startproject`
  - Create `dealership` Django app with `python manage.py startapp dealership`
  - Install required packages: `djangorestframework`, `djangorestframework-simplejwt`, `psycopg2-binary`, `django-cors-headers`, `pillow`
  - Configure `settings.py` with installed apps (rest_framework, rest_framework_simplejwt, corsheaders, dealership)
  - Set up PostgreSQL database connection in `settings.py`
  - Configure CORS settings to allow frontend origin
  - Create `requirements.txt` with all dependencies
  - _Requirements: 9.6, 10.5_

- [x] 2. Configure Django REST Framework and JWT authentication
  - Add REST framework settings to `settings.py` (pagination, authentication classes)
  - Configure JWT settings (access token lifetime, refresh token lifetime, algorithm)
  - Add JWT authentication to REST framework default authentication classes
  - Configure CORS middleware in `settings.py`
  - Set up media file handling (MEDIA_URL, MEDIA_ROOT)
  - Configure static files settings
  - _Requirements: 9.1, 9.2, 1.7, 11.1_

- [ ]* 2.1 Write unit tests for Django configuration
  - Test database connection
  - Test CORS configuration
  - Test JWT token generation
  - _Requirements: 9.1, 9.6_

### Phase 2: Database Models

- [x] 3. Create User model and authentication models
  - Extend Django's AbstractUser or use custom User model
  - Add fields: email (unique), first_name, last_name, is_customer, is_admin
  - Configure email as USERNAME_FIELD
  - Create and run migrations
  - _Requirements: 1.1, 1.7_

- [x] 4. Create Car and Category models
  - Create Category model with fields: name, slug, description
  - Create Car model with fields: name, brand, category (ForeignKey), price, description, year, mileage, fuel_type, transmission, color, is_available, created_at, updated_at
  - Add image field for car images (ImageField with upload_to)
  - Create and run migrations
  - _Requirements: 2.1, 2.4, 2.7_

- [x] 5. Create Cart and CartItem models
  - Create Cart model with fields: user (OneToOneField), created_at, updated_at
  - Create CartItem model with fields: cart (ForeignKey), car (ForeignKey), quantity, added_at
  - Add unique constraint on cart + car combination
  - Create and run migrations
  - _Requirements: 3.1, 3.2, 3.6, 3.7_

- [x] 6. Create Favorite model
  - Create Favorite model with fields: user (ForeignKey), car (ForeignKey), created_at
  - Add unique constraint on user + car combination
  - Create and run migrations
  - _Requirements: 4.1, 4.2, 4.5_

- [x] 7. Create Order and OrderItem models
  - Create Order model with fields: user (ForeignKey), total_price, status (choices: pending, confirmed, completed, cancelled), created_at, updated_at
  - Create OrderItem model with fields: order (ForeignKey), car (ForeignKey), quantity, price_at_purchase
  - Create and run migrations
  - _Requirements: 5.1, 5.2, 5.6, 5.7_

- [x] 8. Create Booking model
  - Create Booking model with fields: user (ForeignKey), car (ForeignKey), booking_date, booking_time, notes, status (choices: pending, confirmed, completed, cancelled), created_at
  - Add validation for future dates
  - Create and run migrations
  - _Requirements: 6.1, 6.2, 6.4_

- [x] 9. Create Review model
  - Create Review model with fields: user (ForeignKey), car (ForeignKey), rating (IntegerField with validators 1-5), comment, created_at, updated_at
  - Add unique constraint on user + car combination
  - Create and run migrations
  - _Requirements: 7.1, 7.3, 7.7_

- [x] 10. Create ContactMessage model
  - Create ContactMessage model with fields: name, email, subject, message, is_read, created_at
  - Add email validation
  - Create and run migrations
  - _Requirements: 8.1, 8.3, 8.4_

- [ ]* 10.1 Write unit tests for all models
  - Test model creation and field validation
  - Test unique constraints
  - Test foreign key relationships
  - Test model methods and properties
  - _Requirements: 10.4, 10.5_

- [x] 11. Checkpoint - Verify database schema
  - Run `python manage.py makemigrations` to ensure no pending migrations
  - Run `python manage.py migrate` to apply all migrations
  - Verify all tables created in PostgreSQL
  - Test model creation in Django shell

### Phase 3: Django Admin Configuration

- [x] 12. Configure Django admin for all models
  - Register User model with admin site
  - Register Car model with list_display, list_filter, search_fields
  - Register Category model with admin site
  - Register Cart and CartItem models with inline editing
  - Register Favorite model with list_display and filters
  - Register Order and OrderItem models with inline editing and status filters
  - Register Booking model with date filters and status management
  - Register Review model with rating filters
  - Register ContactMessage model with read/unread filters
  - _Requirements: 5.7, 6.3, 8.5_

### Phase 4: Serializers

- [x] 13. Create User serializers
  - Create UserSerializer with fields: id, email, first_name, last_name, is_customer, is_admin
  - Create UserRegistrationSerializer with password validation and hashing
  - Create UserLoginSerializer for authentication
  - Exclude password from UserSerializer output
  - _Requirements: 1.1, 1.7_

- [x] 14. Create Car and Category serializers
  - Create CategorySerializer with all fields
  - Create CarSerializer with nested CategorySerializer
  - Include image URL in CarSerializer
  - Add method field for average_rating calculation
  - Create CarListSerializer (optimized for list views)
  - Create CarDetailSerializer (includes all details and specifications)
  - _Requirements: 2.1, 2.4, 2.7, 7.4_

- [x] 15. Create Cart serializers
  - Create CartItemSerializer with nested CarSerializer
  - Create CartSerializer with nested CartItemSerializer list
  - Add method field for total_price calculation
  - _Requirements: 3.1, 3.4_

- [x] 16. Create Favorite serializer
  - Create FavoriteSerializer with nested CarSerializer
  - Include user and car details
  - _Requirements: 4.1, 4.3_

- [x] 17. Create Order serializers
  - Create OrderItemSerializer with car details and price_at_purchase
  - Create OrderSerializer with nested OrderItemSerializer list
  - Add method field for total_price calculation
  - Create OrderCreateSerializer for order creation
  - _Requirements: 5.1, 5.3, 5.4, 5.6_

- [x] 18. Create Booking serializer
  - Create BookingSerializer with nested CarSerializer
  - Add validation for future dates and business hours
  - Include user, car, and status details
  - _Requirements: 6.1, 6.2, 6.4, 6.5_

- [x] 19. Create Review serializer
  - Create ReviewSerializer with user name and car details
  - Add rating validation (1-5)
  - Include created_at and updated_at timestamps
  - _Requirements: 7.1, 7.2, 7.3_

- [x] 20. Create ContactMessage serializer
  - Create ContactMessageSerializer with all fields
  - Add email format validation
  - Add validation for required fields
  - _Requirements: 8.1, 8.3, 8.4_

- [ ]* 20.1 Write unit tests for all serializers
  - Test serialization and deserialization
  - Test validation rules
  - Test nested serializers
  - Test method fields
  - _Requirements: 10.1, 10.4, 10.5_

### Phase 5: Permissions and Authentication

- [x] 21. Create custom permission classes
  - Create IsOwnerOrAdmin permission class
  - Create IsAdminUser permission class
  - Create IsAuthenticatedOrReadOnly permission class
  - Create IsOwner permission class for user-specific resources
  - _Requirements: 9.3, 9.4_

- [x] 22. Create authentication views
  - Create user registration view (POST /api/auth/register/)
  - Create user login view using JWT (POST /api/auth/login/)
  - Create token refresh view (POST /api/auth/refresh/)
  - Create logout view (POST /api/auth/logout/)
  - Create user profile view (GET /api/auth/profile/)
  - Add password hashing in registration
  - _Requirements: 1.1, 1.2, 1.3, 1.4, 1.5, 1.6, 1.7, 1.8_

- [ ]* 22.1 Write integration tests for authentication
  - Test user registration flow
  - Test login with valid credentials
  - Test login with invalid credentials
  - Test token refresh
  - Test logout
  - _Requirements: 1.1, 1.2, 1.3, 1.4, 1.5, 1.6_

### Phase 6: API ViewSets and Endpoints

- [x] 23. Create Car ViewSet and endpoints
  - Create CarViewSet with list, retrieve, create, update, destroy actions
  - Add filtering by category, brand, price range
  - Add search by name, brand, description
  - Add ordering by price, created_at
  - Add pagination (page size: 12)
  - Configure permissions (read-only for non-admin)
  - Register routes: GET/POST /api/cars/, GET/PUT/DELETE /api/cars/{id}/
  - _Requirements: 2.1, 2.2, 2.3, 2.4, 2.5, 2.6, 9.5_

- [ ]* 23.1 Write integration tests for Car API
  - Test car list retrieval
  - Test car detail retrieval
  - Test filtering and search
  - Test pagination
  - Test admin-only operations
  - _Requirements: 2.1, 2.2, 2.3, 2.4, 2.5, 2.6_

- [x] 24. Create Cart ViewSet and endpoints
  - Create CartViewSet with custom actions: add_item, update_item, remove_item, clear_cart
  - Implement GET /api/cart/ to retrieve user's cart
  - Implement POST /api/cart/add/ to add item to cart
  - Implement PUT /api/cart/update/{item_id}/ to update quantity
  - Implement DELETE /api/cart/remove/{item_id}/ to remove item
  - Add authentication requirement
  - Handle cart creation if not exists
  - _Requirements: 3.1, 3.2, 3.3, 3.4, 3.5, 3.6, 3.7_

- [ ]* 24.1 Write integration tests for Cart API
  - Test add to cart
  - Test update cart item quantity
  - Test remove from cart
  - Test cart retrieval
  - Test unauthenticated access rejection
  - _Requirements: 3.1, 3.2, 3.3, 3.4, 3.5_

- [x] 25. Create Favorite ViewSet and endpoints
  - Create FavoriteViewSet with list, create, destroy actions
  - Implement GET /api/favorites/ to list user's favorites
  - Implement POST /api/favorites/ to add favorite
  - Implement DELETE /api/favorites/{id}/ to remove favorite
  - Add authentication requirement
  - Prevent duplicate favorites
  - _Requirements: 4.1, 4.2, 4.3, 4.4, 4.5, 4.6_

- [ ]* 25.1 Write integration tests for Favorite API
  - Test add to favorites
  - Test remove from favorites
  - Test list favorites
  - Test duplicate prevention
  - Test unauthenticated access rejection
  - _Requirements: 4.1, 4.2, 4.3, 4.4, 4.5_

- [x] 26. Create Order ViewSet and endpoints
  - Create OrderViewSet with list, retrieve, create actions
  - Implement GET /api/orders/ to list user's orders
  - Implement GET /api/orders/{id}/ to retrieve order details
  - Implement POST /api/orders/ to create order from cart
  - Add order creation logic: copy cart items, calculate total, clear cart
  - Add admin action to update order status
  - Add authentication requirement
  - Validate cart is not empty before order creation
  - _Requirements: 5.1, 5.2, 5.3, 5.4, 5.5, 5.6, 5.7_

- [ ]* 26.1 Write integration tests for Order API
  - Test order creation from cart
  - Test order list retrieval
  - Test order detail retrieval
  - Test cart clearing after order
  - Test empty cart validation
  - Test admin status update
  - _Requirements: 5.1, 5.2, 5.3, 5.4, 5.5, 5.7_

- [x] 27. Create Booking ViewSet and endpoints
  - Create BookingViewSet with list, retrieve, create, update actions
  - Implement GET /api/bookings/ to list user's bookings
  - Implement POST /api/bookings/ to create booking
  - Implement PUT /api/bookings/{id}/ to update booking (admin only)
  - Add date validation (future dates only)
  - Add time validation (business hours: 9 AM - 6 PM)
  - Add authentication requirement
  - _Requirements: 6.1, 6.2, 6.3, 6.4, 6.5, 6.6_

- [ ]* 27.1 Write integration tests for Booking API
  - Test booking creation
  - Test booking list retrieval
  - Test date validation
  - Test time validation
  - Test admin status update
  - Test unauthenticated access rejection
  - _Requirements: 6.1, 6.2, 6.3, 6.4, 6.5, 6.6_

- [x] 28. Create Review ViewSet and endpoints
  - Create ReviewViewSet with list, retrieve, create, update, destroy actions
  - Implement GET /api/cars/{car_id}/reviews/ to list car reviews
  - Implement POST /api/cars/{car_id}/reviews/ to create review
  - Implement PUT /api/reviews/{id}/ to update own review
  - Implement DELETE /api/reviews/{id}/ to delete own review
  - Add rating validation (1-5)
  - Prevent duplicate reviews per user per car
  - Add authentication requirement
  - Calculate and include average rating in car serializer
  - _Requirements: 7.1, 7.2, 7.3, 7.4, 7.5, 7.6, 7.7_

- [ ]* 28.1 Write integration tests for Review API
  - Test review creation
  - Test review list retrieval
  - Test review update
  - Test review deletion
  - Test rating validation
  - Test duplicate prevention
  - Test average rating calculation
  - _Requirements: 7.1, 7.2, 7.3, 7.4, 7.5, 7.6, 7.7_

- [x] 29. Create ContactMessage ViewSet and endpoints
  - Create ContactMessageViewSet with list, create actions
  - Implement POST /api/contact/ to submit contact message
  - Implement GET /api/contact/ to list messages (admin only)
  - Implement PUT /api/contact/{id}/mark-read/ to mark as read (admin only)
  - Add email format validation
  - Add required field validation
  - Allow unauthenticated access to POST endpoint
  - _Requirements: 8.1, 8.2, 8.3, 8.4, 8.5_

- [ ]* 29.1 Write integration tests for ContactMessage API
  - Test message submission
  - Test message list retrieval (admin)
  - Test mark as read (admin)
  - Test email validation
  - Test required field validation
  - _Requirements: 8.1, 8.2, 8.3, 8.4, 8.5_

- [x] 30. Configure URL routing
  - Create `urls.py` in dealership app
  - Register all ViewSets with DefaultRouter
  - Include authentication URLs
  - Include admin URLs
  - Configure media file serving for development
  - Include API documentation URLs (optional: drf-spectacular)
  - _Requirements: 9.5, 9.6_

- [x] 31. Checkpoint - Test all API endpoints
  - Use Django REST Framework browsable API to test all endpoints
  - Verify authentication and permissions
  - Test CRUD operations for all resources
  - Verify error handling and validation
  - Ensure all tests pass

### Phase 7: Frontend API Integration

- [x] 32. Set up Axios API client
  - Install axios: `npm install axios`
  - Create `src/services/api.ts` with axios instance
  - Configure base URL for backend API
  - Add request interceptor to include JWT token in headers
  - Add response interceptor for error handling and token refresh
  - _Requirements: 9.1, 11.5, 11.6_

- [x] 33. Create API service modules
  - Create `src/services/auth.service.ts` with register, login, logout, refresh, getProfile functions
  - Create `src/services/car.service.ts` with getCars, getCarById, searchCars, filterCars functions
  - Create `src/services/cart.service.ts` with getCart, addToCart, updateCartItem, removeFromCart functions
  - Create `src/services/favorite.service.ts` with getFavorites, addFavorite, removeFavorite functions
  - Create `src/services/order.service.ts` with getOrders, getOrderById, createOrder functions
  - Create `src/services/booking.service.ts` with getBookings, createBooking functions
  - Create `src/services/review.service.ts` with getReviews, createReview, updateReview, deleteReview functions
  - Create `src/services/contact.service.ts` with submitContactMessage function
  - _Requirements: 2.1, 3.1, 4.1, 5.1, 6.1, 7.1, 8.1_

- [ ]* 33.1 Write unit tests for API service modules
  - Test API calls with mocked axios
  - Test error handling
  - Test token inclusion in headers
  - _Requirements: 10.6, 11.5_

### Phase 8: Frontend State Management

- [x] 34. Create AuthContext for authentication state
  - Create `src/context/AuthContext.tsx` with user state, login, logout, register functions
  - Implement token storage in localStorage
  - Implement automatic token refresh
  - Implement session restoration on page load
  - Add loading and error states
  - _Requirements: 11.1, 11.2, 11.3, 11.5, 11.6_

- [x] 35. Create CartContext for cart state
  - Create `src/context/CartContext.tsx` with cart state, addToCart, updateQuantity, removeFromCart, clearCart functions
  - Sync cart state with backend API
  - Add loading and error states
  - Calculate cart total
  - _Requirements: 3.1, 3.2, 3.3, 3.4_

- [x] 36. Create FavoritesContext for favorites state
  - Create `src/context/FavoritesContext.tsx` with favorites state, addFavorite, removeFavorite, toggleFavorite functions
  - Sync favorites state with backend API
  - Add loading and error states
  - _Requirements: 4.1, 4.2, 4.3_

- [x] 37. Update DealershipContext to use API data
  - Modify `src/context/DealershipContext.tsx` to fetch cars from backend API
  - Remove hardcoded car data
  - Add loading and error states
  - Implement search and filter functionality with API calls
  - _Requirements: 2.1, 2.2, 2.3, 2.5_

- [x] 38. Wrap App with context providers
  - Update `src/main.tsx` to wrap App with AuthContext, CartContext, FavoritesContext
  - Ensure proper provider nesting order
  - _Requirements: 11.1, 11.2_

### Phase 9: Authentication UI

- [x] 39. Create ProtectedRoute component
  - Create `src/components/auth/ProtectedRoute.tsx`
  - Check authentication state from AuthContext
  - Redirect to login page if not authenticated
  - Show loading state while checking authentication
  - _Requirements: 11.3, 9.4_

- [x] 40. Update Login page with API integration
  - Update `src/pages/AuthPages.tsx` LoginPage component
  - Connect to AuthContext login function
  - Add form validation
  - Display error messages from API
  - Redirect to home page on successful login
  - Add "Remember me" functionality (optional)
  - _Requirements: 1.3, 1.4, 10.6, 12.3, 12.4_

- [x] 41. Update Signup page with API integration
  - Update `src/pages/AuthPages.tsx` SignupPage component
  - Connect to AuthContext register function
  - Add form validation (email format, password strength)
  - Display error messages from API
  - Redirect to login page on successful registration
  - _Requirements: 1.1, 1.2, 1.8, 10.6, 12.3, 12.4_

- [x] 42. Update Navbar with authentication state
  - Update `src/components/layout/Navbar.tsx`
  - Show user name and logout button when authenticated
  - Show login/signup links when not authenticated
  - Add cart item count badge
  - Add favorites count badge
  - Add profile dropdown menu
  - _Requirements: 11.2, 12.1_

- [x] 43. Create Profile page
  - Create `src/pages/ProfilePage.tsx`
  - Display user information
  - Show order history
  - Show booking history
  - Add logout button
  - Make it a protected route
  - _Requirements: 5.3, 6.2, 11.2_

### Phase 10: Enhanced UI Components

- [x] 44. Update CarCard component with favorites and cart
  - Update `src/components/common/CarCard.tsx`
  - Add favorite toggle button with heart icon
  - Add "Add to Cart" button
  - Connect to CartContext and FavoritesContext
  - Show loading states for actions
  - Display success/error notifications
  - _Requirements: 3.1, 4.1, 12.3, 12.4_

- [x] 45. Update CarsPage with API integration
  - Update `src/pages/CarsPage.tsx`
  - Fetch cars from backend API via DealershipContext
  - Implement search functionality
  - Implement category filtering
  - Implement price range filtering
  - Implement sorting (price, date)
  - Add loading skeleton
  - Add error handling
  - _Requirements: 2.1, 2.2, 2.3, 2.5, 2.6, 12.2, 12.6_

- [x] 46. Update CarDetailsPage with reviews and booking
  - Update `src/pages/CarDetailsPage.tsx`
  - Fetch car details from backend API
  - Display car images in gallery
  - Add review section with list and form
  - Add booking form
  - Add "Add to Cart" button
  - Add favorite toggle button
  - Connect to all relevant contexts
  - _Requirements: 2.4, 6.1, 7.1, 7.2, 12.3, 12.7_

- [x] 47. Update CartPage with API integration
  - Update `src/pages/CartPage.tsx`
  - Fetch cart from backend API via CartContext
  - Implement quantity update
  - Implement item removal
  - Display cart total
  - Add "Proceed to Checkout" button
  - Add loading and error states
  - _Requirements: 3.2, 3.3, 3.4, 12.2, 12.3_

- [x] 48. Create CheckoutPage
  - Create `src/pages/CheckoutPage.tsx`
  - Display order summary
  - Add checkout form (shipping address, payment method placeholder)
  - Implement order creation
  - Clear cart on successful order
  - Redirect to order confirmation page
  - Make it a protected route
  - _Requirements: 5.1, 5.2, 5.5, 12.3_

- [x] 49. Update FavoritesPage with API integration
  - Update `src/pages/FavoritesPage.tsx`
  - Fetch favorites from backend API via FavoritesContext
  - Display favorite cars in grid
  - Add remove from favorites button
  - Add "Add to Cart" button for each car
  - Add loading and error states
  - Make it a protected route
  - _Requirements: 4.3, 12.2, 12.3_

- [x] 50. Update ContactPage with API integration
  - Update `src/pages/StaticPages.tsx` ContactPage component
  - Connect to contact service
  - Add form validation
  - Display success message on submission
  - Display error messages from API
  - Clear form on successful submission
  - _Requirements: 8.1, 8.3, 8.4, 10.6, 12.3, 12.4_

- [x] 51. Create BookingsPage
  - Create `src/pages/BookingsPage.tsx`
  - Fetch user's bookings from backend API
  - Display bookings in list/card format
  - Show booking status with color coding
  - Add filter by status
  - Make it a protected route
  - _Requirements: 6.2, 12.1_

- [x] 52. Update HomePage with dynamic data
  - Update `src/pages/HomePage.tsx`
  - Fetch featured cars from backend API
  - Update CategoryFilter to use API data
  - Add loading states
  - _Requirements: 2.1, 12.2_

### Phase 11: Error Handling and Notifications

- [x] 53. Implement global error handling
  - Create error boundary component
  - Add error logging
  - Display user-friendly error messages
  - Handle network errors gracefully
  - _Requirements: 10.1, 10.2, 10.6_

- [x] 54. Implement toast notifications
  - Configure react-toastify for all user actions
  - Add success notifications (add to cart, order placed, etc.)
  - Add error notifications (API errors, validation errors)
  - Add info notifications (session expired, etc.)
  - _Requirements: 12.3, 12.4_

### Phase 12: Responsive Design and UX

- [x] 55. Ensure responsive design for all pages
  - Test all pages on mobile, tablet, desktop
  - Fix layout issues
  - Optimize images for different screen sizes
  - Add mobile navigation menu
  - _Requirements: 12.1_

- [x] 56. Implement loading states
  - Add loading skeletons for car listings
  - Add loading spinners for buttons
  - Add loading indicators for page transitions
  - _Requirements: 12.2_

- [x] 57. Optimize dark mode
  - Ensure all new components support dark mode
  - Test dark mode transitions
  - Persist dark mode preference
  - _Requirements: 11.4, 12.5_

- [x] 58. Implement lazy loading for images
  - Add lazy loading to car images
  - Add image placeholders
  - Optimize image sizes
  - _Requirements: Performance.3_

### Phase 13: Testing

- [ ]* 59. Write frontend integration tests
  - Test authentication flow (login, signup, logout)
  - Test cart operations (add, update, remove)
  - Test favorites operations (add, remove)
  - Test order creation flow
  - Test booking creation flow
  - Test review submission
  - Test contact form submission
  - _Requirements: 1.1, 3.1, 4.1, 5.1, 6.1, 7.1, 8.1_

- [ ]* 60. Write backend API integration tests
  - Test all API endpoints with authentication
  - Test permission enforcement
  - Test data validation
  - Test error responses
  - _Requirements: 9.1, 9.2, 9.3, 9.4, 10.1, 10.2_

- [ ]* 61. Perform end-to-end testing
  - Test complete user journeys (browse → cart → checkout → order)
  - Test authentication flows
  - Test admin operations
  - Test error scenarios
  - _Requirements: All requirements_

- [x] 62. Checkpoint - Ensure all tests pass
  - Run all backend tests: `python manage.py test`
  - Run all frontend tests: `npm test`
  - Fix any failing tests
  - Verify test coverage meets requirements

### Phase 14: Deployment Preparation

- [x] 63. Configure production settings
  - Create `settings_production.py` with production-specific settings
  - Configure environment variables for sensitive data (SECRET_KEY, DATABASE_URL, etc.)
  - Set DEBUG=False
  - Configure ALLOWED_HOSTS
  - Configure CORS for production frontend URL
  - Set up static file serving (WhiteNoise or CDN)
  - Configure media file storage (S3 or similar)
  - _Requirements: Security.1, Security.2, Scalability.3_

- [x] 64. Set up database migrations for production
  - Review all migrations
  - Test migrations on production-like database
  - Create database backup strategy
  - _Requirements: Reliability.4_

- [x] 65. Configure frontend environment variables
  - Create `.env.production` with production API URL
  - Update axios base URL to use environment variable
  - Configure build settings for production
  - _Requirements: Security.1_

- [x] 66. Optimize frontend build
  - Run production build: `npm run build`
  - Analyze bundle size
  - Implement code splitting if needed
  - Optimize assets (images, fonts)
  - _Requirements: Performance.1, Performance.3_

- [x] 67. Set up logging and monitoring
  - Configure Django logging for production
  - Set up error tracking (Sentry or similar)
  - Configure performance monitoring
  - _Requirements: Reliability.2_

- [x] 68. Create deployment documentation
  - Document deployment steps
  - Document environment variables
  - Document database setup
  - Document backup and recovery procedures
  - _Requirements: Maintainability.3_

- [x] 69. Final checkpoint - Production readiness
  - Verify all environment variables configured
  - Test production build locally
  - Verify database migrations
  - Verify static and media file serving
  - Verify HTTPS configuration
  - Verify CORS configuration
  - Run security checklist
  - Ensure all tests pass

## Notes

- Tasks marked with `*` are optional testing tasks and can be skipped for faster MVP delivery
- Each task references specific requirements for traceability
- Checkpoints ensure incremental validation and provide opportunities to address issues
- Backend tasks (Django/Python) should be completed before frontend integration tasks
- The implementation uses Django + DRF for backend and React 19 + TypeScript for frontend
- JWT authentication is used for secure API access
- PostgreSQL is used for data persistence
- All API endpoints follow RESTful conventions
- The frontend uses Context API for state management (can be replaced with Redux if needed)
- Testing tasks are comprehensive but optional to allow for faster iteration
- Deployment tasks prepare the application for production but actual deployment steps depend on hosting platform
