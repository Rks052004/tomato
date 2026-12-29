# Tomato

A food delivery app with separate experiences for customers, restaurant owners, riders and admins. The React frontend talks to six Node.js services.

## Features

- **Customers:** sign in with Google, find nearby restaurants, manage a cart and addresses, pay with Razorpay or Stripe, and follow the rider on a map.
- **Restaurant owners:** register a restaurant, manage the menu, and handle incoming orders in real time.
- **Riders:** create a profile, go online, accept deliveries, and share live location with the customer.
- **Admins:** verify new restaurants and riders.

## Tech stack

| Area | Tools |
| --- | --- |
| Frontend | React, TypeScript, Vite, Tailwind CSS, React Router, Leaflet, Socket.IO client |
| Backend | Node.js, Express, TypeScript |
| Data and messaging | MongoDB, RabbitMQ |
| Third-party services | Google OAuth, Cloudinary, Razorpay, Stripe |

## Project structure

```
frontend/          React app
services/
  auth/            Google login, roles, user profile
  restaurant/      Restaurants, menu, cart, addresses, orders
  utils/           Image upload and payments
  realtime/        Socket.IO events
  rider/           Rider profiles, order acceptance, live location
  admin/           Restaurant and rider verification
```

Services call each other over HTTP, protected by a shared `INTERNAL_SERVICE_KEY`. RabbitMQ carries payment and order-ready events.

## Getting started

### Prerequisites

- Node.js 22
- A MongoDB database
- A RabbitMQ server
- Google OAuth, Cloudinary, Razorpay and Stripe credentials

### 1. Clone

```bash
git clone https://github.com/Rks052004/tomato.git
cd tomato
```

### 2. Add environment files

Create a `.env` file in each folder below. Never commit these files.

| Folder | Local port | Variables |
| --- | --- | --- |
| `services/auth` | 5000 | `PORT`, `MONGO_URI`, `JWT_SEC`, `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET` |
| `services/restaurant` | 5001 | `PORT`, `MONGO_URI`, `JWT_SEC`, `UTILS_SERVICE`, `REALTIME_SERVICE`, `INTERNAL_SERVICE_KEY`, `RABBITMQ_URL`, `PAYMENT_QUEUE`, `RIDER_QUEUE`, `ORDER_READY_QUEUE` |
| `services/utils` | 5002 | `PORT`, `CLOUD_NAME`, `CLOUD_API_KEY`, `CLOUD_SECRET_KEY`, `FRONTEND_URL`, `RESTAURANT_SERVICE`, `INTERNAL_SERVICE_KEY`, `RABBITMQ_URL`, `PAYMENT_QUEUE`, `RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET`, `STRIPE_SECRET_KEY` |
| `services/realtime` | 5004 | `PORT`, `JWT_SEC`, `INTERNAL_SERVICE_KEY` |
| `services/rider` | 5005 | `PORT`, `MONGO_URI`, `JWT_SEC`, `UTILS_SERVICE`, `REALTIME_SERVICE`, `RESTAURANT_SERVICE`, `INTERNAL_SERVICE_KEY`, `RABBITMQ_URL`, `RIDER_QUEUE`, `ORDER_READY_QUEUE` |
| `services/admin` | 5006 | `PORT`, `MONGO_URI`, `JWT_SEC`, `DB_NAME` |
| `frontend` | | `VITE_STRIPE_PUBLISHABLE_KEY` |

- Use the same `JWT_SEC` and `INTERNAL_SERVICE_KEY` everywhere they appear.
- `*_SERVICE` values are base URLs, such as `http://localhost:5004`.
- Queue names must match across services, for example `payment_event`, `rider_queue` and `order_ready_queue`.

### 3. Point the frontend at your services

Service URLs are set in `frontend/src/main.tsx` and currently point to the hosted deployment. Change them to your local ports for development. The Google client ID is set in the same file.

### 4. Run

Run each service in its own terminal:

```bash
cd services/auth    # repeat for each service
npm install
npm run build       # needed once before the first dev run
npm run dev
```

Then start the frontend:

```bash
cd frontend
npm install
npm run dev
```

## Deployment

- **Frontend:** set the root directory to `frontend` (it includes a `vercel.json`).
- **Services:** each has its own `Dockerfile`. Set its environment variables on the host.

## License

[MIT](LICENSE)
