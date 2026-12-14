# Namsora Global

Full-stack starter: React frontend + Flask API backend.

## GitHub structure

```text
namsora-global/
├── frontend/                 # Copy your existing React project here
│   ├── public/images/
│   ├── src/
│   └── package.json
├── backend/
│   ├── app/
│   │   ├── routes/
│   │   ├── __init__.py
│   │   ├── extensions.py
│   │   ├── models.py
│   │   └── utils.py
│   ├── instance/
│   ├── .env.example
│   ├── requirements.txt
│   ├── config.py
│   ├── run.py
│   └── seed.py
├── .gitignore
└── README.md
```

The ZIP contains the complete backend. Copy your existing React files into `frontend/`; do not replace them with placeholders.

## Run backend on Windows

```powershell
cd backend
py -m venv .venv
.\.venv\Scripts\Activate.ps1
python -m pip install -r requirements.txt
Copy-Item .env.example .env
python seed.py
python run.py
```

API: http://127.0.0.1:5000

## API routes

- `GET /api/health`
- `GET /api/products?q=chocolate&category=Chocolate&sort=price_asc`
- `GET /api/products/<slug>`
- `GET /api/categories`
- `POST /api/orders`
- `GET /api/orders/<order_number>?email=customer@example.com`
- `POST /api/contact`
- `POST /api/wholesale`

### Order request example

```json
{
  "customer": {
    "name": "Customer Name",
    "email": "customer@example.com",
    "phone": "9876543210",
    "address": "House / street",
    "city": "Delhi",
    "pincode": "110001"
  },
  "items": [{"product_id": 1, "quantity": 2}],
  "notes": "Please call before delivery."
}
```

Orders are stored as `pending` and `unpaid`. This starter does not process payments, calculate shipping, send emails, or provide an admin dashboard. Add and test those integrations before taking real paid orders.

## Deploy

Deploy `backend/` to Render:
- Build: `pip install -r requirements.txt`
- Start: `gunicorn run:app`
- Set `SECRET_KEY`, `FRONTEND_ORIGIN`, and `DATABASE_URL`.

Deploy the existing React `frontend/` to Vercel. Set `REACT_APP_API_URL` (Create React App) or `VITE_API_URL` (Vite) to `https://YOUR-API.onrender.com/api`.

Use managed PostgreSQL for production. SQLite in a hosted service may not persist across restarts/deployments. Set `FRONTEND_ORIGIN` to the exact deployed Vercel domain.

Product names/prices and image filenames in `seed.py` are starter catalogue data based on your supplied product screenshots. Verify all details before publishing.
