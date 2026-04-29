# Design Document: Fullstack Car Dealership Upgrade

## Overview

This design document outlines the comprehensive upgrade of the existing React-based car dealership frontend application into a full-stack solution with a Django REST Framework backend. The system will transform the current client-side-only application into a production-ready platform with persistent data storage, user authentication, and complete e-commerce functionality including cart management, favorites, orders, bookings, reviews, and contact messaging.

The architecture follows a clean separation between frontend and backend, communicating via RESTful APIs. The frontend (React 19 + TypeScript) handles UI/UX and client-side state management, while the backend (Django + DRF) manages business logic, data persistence (PostgreSQL), authentication (JWT), and API endpoints. This design enables scalability, maintainability, and the ability to support multiple client applications in the future.

## Architecture

### System Overview

```mermaid
graph TB
    subgraph "Client Layer"
        Browser[Web Browser]
        ReactApp[React Application]
    end
    
    subgraph "Frontend - React 19 + TypeScript"
        Router[React Router]
        Context[Context API / Redux]
        Components[UI Components]
        API[Axios API Client]
    end
    
    subgraph "Backend - Django + DRF"
        Gateway[API Gateway / NGINX]
        Auth[JWT Authentication]
        Views[DRF ViewSets]
        Serializers[DRF Serializers]
        Models[Django Models]
        Permissions[Permission Classes]
    end
    
    subgraph "Data Layer"
        PostgreSQL[(PostgreSQL Database)]
        Media[Media Storage]
    end
    
    Browser --> ReactApp
    ReactApp --> Router
    Router --> Components
    Components --> Context
    Context --> API
    
    API -->|HTTP/REST| Gateway
    Gateway --> Auth
    Auth --> Views
    Views --> Serializers
    Serializers --> Models
    Views --> Permissions
    Models --> PostgreSQL
    Models --> Media
```

### Communication Flow

```mermaid
sequenceDiagram
    participant User
    participant React
    participant Axios
    participant Django
    participant Database
    
    User->>React: Interact with UI
    React->>Axios: API Request (with JWT)
    Axios->>Django: HTTP Request
    Django->>Django: Authenticate JWT
    Django->>Django: Validate Permissions
    Django->>Database: Query/Mutation
    Database-->>Django: Data
    Django-->>Axios: JSON Response
    Axios-->>React: Update State
    React-->>User: Render UI
