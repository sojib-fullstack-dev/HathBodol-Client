# HathBodol

**HathBodol** is a community-based buy-and-sell marketplace for pre-owned products. It helps people discover affordable second-hand items, buy and sell through a structured platform, and build trust through seller verification, listing moderation, secure payments, and buyer reviews.

## Live Links

- **Live Website:** https://hathbodol.vercel.app/
- **Backend API:** https://hathbodol-server.vercel.app/
- **Client Repository:** https://github.com/sojib-fullstack-dev/HathBodol-Client
- **Server Repository:** https://github.com/sojib-fullstack-dev/HathBodol-Server

## Key Features

### Buyer
- Register and sign in as a buyer.
- Browse approved second-hand product listings.
- Search products by title and description.
- Filter by category, price, condition, and location.
- Sort products by price, newest, and popularity.
- View product and seller details.
- Add products to a wishlist.
- Place orders and pay securely through Stripe.
- Track orders and mark shipped orders as delivered.
- Submit reviews for delivered orders.
- Apply to become a seller.

### Seller
- Register as a seller or apply to become one.
- Submit business information and NID/verification documents.
- Get admin approval before selling.
- Create, edit, and delete product listings.
- Submit listings for admin approval.
- Manage received orders and delivery status.
- View sales and revenue information.
- Update personal and business profile information.
- Use buyer features to purchase products.

### Admin
- View platform overview and analytics.
- Manage users and sellers.
- Approve or reject seller applications.
- Approve or reject product listings.
- Manage product categories.
- Manage orders, payments, refunds, and reviews.
- Ban or unban users.
- Monitor platform statistics and trends.

### Additional Features
- Role-based access control for Admin, Buyer, and Seller.
- Seller verification system.
- Admin listing approval system.
- Advanced search, filtering, sorting, and pagination.
- Stripe payment integration.
- AI-powered shopping assistant using Google Gemini.
- Dashboard notifications.
- Responsive user interface.

## Technology Stack

### Frontend
- Next.js (App Router)
- React
- TypeScript
- Tailwind CSS
- Shadcn/ui
- Motion / Framer Motion

### Backend
- Node.js
- Express.js
- TypeScript
- MongoDB

### Authentication & Services
- Better Auth
- JWT
- SSlCommerz
- Google Gemini API

## Project Structure

```text
HathBodol/
├── hathbodol-client/
├── hathbodol-server/
└── planning/
```

## Authentication & Authorization

HathBodol supports three user roles:

| Role | Permissions |
|---|---|
| Admin | Manage the entire platform |
| Buyer | Browse, wishlist, purchase, and review |
| Seller | Manage listings and sales after approval |

New seller accounts require admin approval before they can create listings. Protected APIs verify authentication, roles, and resource ownership.

## Payment & Order Process

1. Buyer selects an approved product.
2. Backend validates the product and calculates the price.
3. Buyer completes payment through Stripe.
4. Backend verifies payment securely.
5. Successful payment confirms the order.
6. Seller manages shipping and delivery.
7. Buyer marks the order as delivered.
8. Buyer can submit a review.

Payment status and order status are maintained separately.

## AI Shopping Assistant

The AI shopping assistant helps users discover products using natural language.

Features include:
- Understand product requests.
- Recommend matching products from actual marketplace listings.
- Help users understand product conditions and categories.
- Answer common buying, selling, payment, and review questions.

Google Gemini API calls are handled through the backend. API keys remain server-side, and the assistant must not invent products, prices, or availability.

## Installation & Setup

### 1. Clone the Client Repository

```bash
git clone https://github.com/sojib-fullstack-dev/HathBodol-Client.git
cd HathBodol-Client
npm install
```

### 2. Configure Client Environment

Create a `.env.local` file and add the required environment variables.

```env
NEXT_PUBLIC_API_URL=
NEXT_PUBLIC_APP_URL=
```

### 3. Run the Client

```bash
npm run dev
```

### 4. Clone the Server Repository

Open another terminal:

```bash
git clone https://github.com/sojib-fullstack-dev/HathBodol-Server.git
cd HathBodol-Server
npm install
```

### 5. Configure Server Environment

Create a `.env` file and add the required environment variables.

```env
PORT=
MONGODB_URI=
BETTER_AUTH_SECRET=
BETTER_AUTH_URL=
JWT_SECRET=
STRIPE_SECRET_KEY=
STRIPE_WEBHOOK_SECRET=
GEMINI_API_KEY=
CLIENT_URL=
```

Use the exact environment variable names required by the application.

### 6. Run the Server

```bash
npm run dev
```

Check each project's `package.json` for the available scripts.

## Test Credentials

Add dedicated demo accounts for testing.

| Role | Email | Password |
|---|---|---|
| Admin | [Admin Email] | [Admin Password] |
| Buyer | [Buyer Email] | [Buyer Password] |
| Approved Seller | [Seller Email] | [Seller Password] |

**Important:** Use dedicated assignment/demo accounts. Never publish personal passwords, real production credentials, or API secrets.

## NPM Packages

The complete package list is available in:

- Client: `hathbodol-client/package.json`
- Server: `hathbodol-server/package.json`

To view installed packages:

```bash
npm list --depth=0
```

Keep the technology and package lists aligned with the actual project dependencies.

## Security

- Store sensitive credentials in environment variables.
- Never expose Stripe secret keys or Gemini API keys in frontend code.
- Verify JWT tokens on the backend.
- Apply role-based authorization to protected APIs.
- Check resource ownership before allowing changes.
- Prevent pending sellers from creating listings.
- Only show approved listings publicly.
- Protect seller verification documents and private user data.
- Verify payments on the server.

## Assignment Submission Checklist

- [ ] Live website deployed.
- [ ] Client GitHub repository submitted.
- [ ] Server GitHub repository submitted.
- [ ] Admin, Buyer, and Seller demo accounts prepared.
- [ ] At least 20 meaningful client commits.
- [ ] At least 12 meaningful server commits.
- [ ] Environment variables configured securely.
- [ ] Authentication and authorization tested.
- [ ] Search, filtering, sorting, and pagination tested.
- [ ] Payment integration tested in production.
- [ ] All public and private routes work after refresh.
- [ ] No production CORS, 404, or 504 errors.

## License

This project is developed for educational and assignment purposes.
