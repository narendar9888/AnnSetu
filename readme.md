# 🍱 FoodRescue — Smart Food Donation & Rescue Platform

<p align="center">
  <b>Turning Surplus Food into Someone's Next Meal.</b>
</p>

<p align="center">
  A full-stack food rescue platform connecting food donors, NGOs, and volunteers to reduce food waste and improve food accessibility through technology.
</p>

<p align="center">
  ![Status](https://img.shields.io/badge/Status-In%20Development-orange)
  ![License](https://img.shields.io/badge/License-MIT-green)
  ![Frontend](https://img.shields.io/badge/Frontend-React-blue)
  ![Backend](https://img.shields.io/badge/Backend-Node.js-green)
  ![Database](https://img.shields.io/badge/Database-PostgreSQL-blue)
</p>

---

## 🌍 Overview

Every day, restaurants, hotels, hostels, supermarkets, and event organizers dispose of large quantities of edible food, while many communities struggle with food insecurity.

**FoodRescue** is a technology-driven food donation and rescue platform designed to bridge this gap.

It provides a centralized ecosystem where food donors can list surplus food, NGOs can discover and request donations, and volunteers can coordinate pickups and deliveries.

The platform aims to make food redistribution faster, more transparent, and more accessible through real-time coordination, location-based discovery, and donation tracking.

### 🎯 Mission

- Reduce avoidable food waste.
- Improve access to surplus edible food.
- Connect food donors with verified NGOs.
- Enable volunteers to coordinate food pickups.
- Build a transparent and accountable food donation ecosystem.

---

## ✨ Key Features

### 1. Multi-Role Authentication & Authorization
- Role-based registration and login.
- Separate dashboards for donors, NGOs, volunteers, and administrators.
- Secure authentication using JWT.
- Password hashing and protected API endpoints.
- Role-based access control.

### 2. Food Donation Management
- Donors can create food donation listings.
- Add food name, category, quantity, and description.
- Specify preparation time, expiry time, and pickup location.
- Upload food images.
- Manage active, completed, and expired donations.
- Track donation status throughout its lifecycle.

### 3. NGO Discovery & Donation Requests
- NGOs can discover available food donations.
- Filter donations based on category, quantity, and location.
- View detailed donation information.
- Request available donations.
- Track request approval and fulfillment status.

### 4. Volunteer Management
- Volunteers can discover available pickup opportunities.
- Accept or decline assigned tasks.
- View pickup and delivery locations.
- Track task progress.
- Update delivery status.

### 5. Location-Based Food Discovery
- Google Maps integration.
- Display donation pickup locations.
- Discover nearby food donations.
- Location-based filtering.
- Pickup and delivery coordination.

### 6. Real-Time Notifications
- Notify NGOs when new donations become available.
- Notify donors when donation requests are received.
- Notify volunteers about pickup assignments.
- Provide updates on donation status.

### 7. Admin Dashboard
- Monitor registered users.
- Manage donor and NGO accounts.
- Verify organizations.
- Monitor donations and requests.
- Track platform activity.
- Identify suspicious or inappropriate listings.

### 8. Donation Analytics & Impact Tracking
- Total food donations.
- Total food successfully rescued.
- Completed deliveries.
- Active volunteers.
- Participating NGOs.
- Estimated food waste reduction.

---

## 👥 User Roles & Workflows

| Role | Responsibilities |
|---|---|
| Donor | Create and manage food donations |
| NGO | Discover and request food donations |
| Volunteer | Handle pickup and delivery |
| Admin | Manage users, donations, and platform operations |

### Food Rescue Workflow

```mermaid
flowchart TD
    A[Donor Lists Surplus Food] --> B[Food Donation Published]
    B --> C[NGO Discovers Donation]
    C --> D[NGO Sends Request]
    D --> E{Donor Approval}
    E -->|Rejected| F[Request Rejected]
    E -->|Approved| G[Volunteer Assigned]
    G --> H[Food Pickup]
    H --> I[Food Delivery]
    I --> J[Delivery Confirmation]
    J --> K[Donation Completed]
```

---

## 🛠️ Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | React.js, Vite |
| Styling | Tailwind CSS |
| Backend | Node.js, Express.js |
| Database | PostgreSQL |
| ORM | Prisma |
| Authentication | JWT, bcrypt |
| Maps | Google Maps API |
| API Communication | REST APIs |
| Version Control | Git, GitHub |
| Deployment | Vercel, Render |
| Testing | Jest / Supertest |

---

## 🏗️ System Architecture

FoodRescue follows a modular full-stack architecture that separates the frontend, backend services, database, and external integrations.

```mermaid
flowchart TB
    U[Users: Donor / NGO / Volunteer / Admin]
    U --> FE[React Frontend]
    FE --> API[Express REST API]
    API --> AUTH[Authentication & RBAC]
    API --> DM[Donation Management]
    API --> RM[Request Management]
    API --> VM[Volunteer Management]
    API --> NM[Notification Service]
    API --> DB[(PostgreSQL)]
    API --> MAPS[Google Maps API]
```

### Architecture Highlights

- Modular backend structure.
- RESTful API design.
- Role-based authorization.
- Relational database with Prisma ORM.
- Centralized error handling.
- Input validation and secure API access.
- External maps integration.

---

## 🗄️ Database Design

FoodRescue uses PostgreSQL to manage relationships between users, donations, requests, and delivery operations.

### Core Database Entities

| Entity | Purpose |
|---|---|
| User | Stores authentication and account details |
| DonorProfile | Stores donor-specific information |
| NGOProfile | Stores NGO information and verification |
| VolunteerProfile | Stores volunteer information |
| Donation | Stores food donation details |
| DonationRequest | Stores NGO requests for donations |
| PickupTask | Manages volunteer pickup assignments |
| Notification | Stores platform notifications |
| Review | Stores feedback and ratings |

### Main Relationships

- One donor can create multiple donations.
- One donation can receive multiple requests.
- One NGO can submit multiple donation requests.
- One volunteer can handle multiple pickup tasks.
- Each pickup task is associated with a donation and its fulfillment process.

---

## 📂 Project Structure
```text

```

---

## ⚙️ Getting Started

### Prerequisites

Make sure you have installed:

- Node.js (LTS)
- npm
- PostgreSQL
- Git
- Google Maps API key

### 1. Clone the Repository

```bash
git clone https://github.com/YOUR_USERNAME/FoodRescue.git

cd FoodRescue
```

### 2. Setup Backend

```bash
cd backend

npm install
```

Create a `.env` file:

```env
PORT=5000
DATABASE_URL="postgresql://USER:PASSWORD@localhost:5432/foodrescue"
JWT_SECRET=your_secure_secret
CLIENT_URL=http://localhost:5173
```

Run Prisma migrations:

```bash
npx prisma generate
npx prisma migrate dev
```

Start the backend:

```bash
npm run dev
```

### 3. Setup Frontend

Open another terminal:

```bash
cd frontend

npm install
```

Create a `.env` file:

```env
VITE_API_URL=http://localhost:5000/api
VITE_GOOGLE_MAPS_API_KEY=your_google_maps_api_key
```

Start the frontend:

```bash
npm run dev
```

### 4. Access the Application

```text
Frontend: http://localhost:5173
Backend:  http://localhost:5000
```

---

## 🔐 Security Considerations

- Password hashing using bcrypt.
- JWT-based authentication.
- Role-based access control.
- Protected API routes.
- Server-side input validation.
- Environment-based secret management.
- Secure handling of uploaded files.
- Authorization checks before donation and request operations.

---

## 📊 Impact & Success Metrics

FoodRescue is designed to measure its real-world impact through:

| Metric | Description |
|---|---|
| Food Rescued | Total quantity of food successfully redistributed |
| Donations Completed | Successfully fulfilled donations |
| Active Donors | Organizations and individuals contributing food |
| NGO Participation | Verified NGOs using the platform |
| Volunteer Activity | Active volunteers and completed tasks |
| Delivery Success Rate | Percentage of successfully completed deliveries |

*Impact metrics should be populated using actual platform data rather than estimated or fabricated numbers.*

---

## 🚀 Future Enhancements

- AI-powered food demand prediction.
- Smart donor-to-NGO matching.
- Automated donation expiry alerts.
- Optimized volunteer pickup routes.
- WhatsApp and SMS notifications.
- Food safety and quality verification workflows.
- Analytics dashboard for food rescue trends.
- Multi-city and multi-region support.
- Cloud-based image storage.
- AI-assisted donation categorization.

---

## 💡 Engineering Challenges & Solutions

| Challenge | Proposed Solution |
|---|---|
| Coordinating multiple user roles | Role-based access control |
| Preventing duplicate donation claims | Database transactions and request validation |
| Managing expiring food | Expiry-based status management |
| Coordinating pickups | Volunteer task assignment |
| Discovering nearby donations | Google Maps and location-based queries |
| Maintaining data consistency | PostgreSQL constraints and Prisma transactions |
| Handling multiple requests | Controlled donation request lifecycle |

---

## 🎓 Skills Demonstrated

This project demonstrates practical engineering skills in:

- Full-Stack Web Development
- REST API Development
- Database Design and Management
- Authentication and Authorization
- Role-Based Access Control
- Third-Party API Integration
- Location-Based Services
- Backend Architecture
- Data Validation and Security
- Git and GitHub
- System Design
- Real-World Problem Solving

---

## 🌱 Social Impact

FoodRescue is more than a food donation application. It is an attempt to build a technology-enabled ecosystem where surplus food becomes an opportunity to support communities.

**Less Waste. More Meals. Stronger Communities.**

---

## 👨‍💻 Developer

**Narendar Kumar**

B.Tech — Computer Science & Artificial Intelligence

Interested in Full-Stack Development, AI Engineering, and building technology that solves real-world problems.

- GitHub: https://github.com/narendar9888
- LinkedIn: https://linkedin.com/in/narendar007

---

## 📄 License

This project is licensed under the MIT License.

---

<p align="center">
  <b>Built with ❤️ to make food rescue accessible, efficient, and impactful.</b>
</p>