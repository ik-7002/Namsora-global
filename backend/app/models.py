from datetime import datetime, timezone
from .extensions import db

def utcnow():
    return datetime.now(timezone.utc)

class Product(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    slug = db.Column(db.String(160), unique=True, nullable=False, index=True)
    name = db.Column(db.String(220), nullable=False)
    brand = db.Column(db.String(100), nullable=False)
    category = db.Column(db.String(100), nullable=False, index=True)
    description = db.Column(db.Text, default="")
    price = db.Column(db.Numeric(10, 2), nullable=False)
    original_price = db.Column(db.Numeric(10, 2))
    weight = db.Column(db.String(80), default="")
    image_url = db.Column(db.String(500), default="")
    in_stock = db.Column(db.Boolean, default=True, nullable=False)
    featured = db.Column(db.Boolean, default=False, nullable=False)
    created_at = db.Column(db.DateTime(timezone=True), default=utcnow)

    def to_dict(self):
        return {
            "id": self.id, "slug": self.slug, "name": self.name,
            "brand": self.brand, "category": self.category,
            "description": self.description, "price": float(self.price),
            "original_price": float(self.original_price) if self.original_price is not None else None,
            "weight": self.weight, "image_url": self.image_url,
            "in_stock": self.in_stock, "featured": self.featured
        }

class Order(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    order_number = db.Column(db.String(32), unique=True, nullable=False, index=True)
    customer_name = db.Column(db.String(120), nullable=False)
    email = db.Column(db.String(254), nullable=False, index=True)
    phone = db.Column(db.String(30), nullable=False)
    address = db.Column(db.String(300), nullable=False)
    city = db.Column(db.String(100), nullable=False)
    pincode = db.Column(db.String(12), nullable=False)
    notes = db.Column(db.Text, default="")
    total = db.Column(db.Numeric(10, 2), nullable=False)
    status = db.Column(db.String(30), default="pending", nullable=False)
    payment_status = db.Column(db.String(30), default="unpaid", nullable=False)
    created_at = db.Column(db.DateTime(timezone=True), default=utcnow)
    items = db.relationship("OrderItem", backref="order", cascade="all, delete-orphan")

class OrderItem(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    order_id = db.Column(db.Integer, db.ForeignKey("order.id"), nullable=False)
    product_id = db.Column(db.Integer, db.ForeignKey("product.id"))
    product_name = db.Column(db.String(220), nullable=False)
    unit_price = db.Column(db.Numeric(10, 2), nullable=False)
    quantity = db.Column(db.Integer, nullable=False)
    line_total = db.Column(db.Numeric(10, 2), nullable=False)

class Inquiry(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    inquiry_type = db.Column(db.String(30), nullable=False)
    name = db.Column(db.String(120), nullable=False)
    business_name = db.Column(db.String(160), default="")
    email = db.Column(db.String(254), nullable=False)
    phone = db.Column(db.String(30), default="")
    subject = db.Column(db.String(180), default="")
    message = db.Column(db.Text, nullable=False)
    created_at = db.Column(db.DateTime(timezone=True), default=utcnow)
