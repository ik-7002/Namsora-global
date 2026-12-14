import secrets
from decimal import Decimal
from flask import Blueprint, jsonify, request
from ..extensions import db
from ..models import Order, OrderItem, Product
from ..utils import clean_text, valid_email

bp = Blueprint("orders", __name__)

@bp.post("/orders")
def create_order():
    data = request.get_json(silent=True) or {}
    customer = data.get("customer") or {}
    items = data.get("items")
    fields = {
        "name": clean_text(customer.get("name"), 120),
        "email": clean_text(customer.get("email"), 254).lower(),
        "phone": clean_text(customer.get("phone"), 30),
        "address": clean_text(customer.get("address"), 300),
        "city": clean_text(customer.get("city"), 100),
        "pincode": clean_text(customer.get("pincode"), 12),
    }
    if not all(fields.values()):
        return jsonify({"error": "Name, email, phone, address, city and pincode are required."}), 400
    if not valid_email(fields["email"]):
        return jsonify({"error": "Enter a valid email address."}), 400
    if not isinstance(items, list) or not items or len(items) > 50:
        return jsonify({"error": "Cart must contain 1 to 50 product lines."}), 400

    order = Order(
        order_number="NG-" + secrets.token_hex(4).upper(),
        customer_name=fields["name"], email=fields["email"], phone=fields["phone"],
        address=fields["address"], city=fields["city"], pincode=fields["pincode"],
        notes=clean_text(data.get("notes"), 1000), total=Decimal("0.00"),
        status="pending", payment_status="unpaid"
    )
    total, seen = Decimal("0.00"), set()
    for line in items:
        try:
            product_id, quantity = int(line.get("product_id")), int(line.get("quantity"))
        except (AttributeError, TypeError, ValueError):
            return jsonify({"error": "Each cart line needs an integer product_id and quantity."}), 400
        if product_id in seen or not 1 <= quantity <= 100:
            return jsonify({"error": "No duplicate products; quantity must be 1 to 100."}), 400
        seen.add(product_id)
        product = db.session.get(Product, product_id)
        if product is None or not product.in_stock:
            return jsonify({"error": f"Product {product_id} is unavailable."}), 400
        line_total = Decimal(str(product.price)) * quantity
        total += line_total
        order.items.append(OrderItem(
            product_id=product.id, product_name=product.name,
            unit_price=product.price, quantity=quantity, line_total=line_total
        ))
    order.total = total
    db.session.add(order)
    db.session.commit()
    return jsonify({
        "message": "Order request saved. No payment has been collected.",
        "order_number": order.order_number, "total": float(order.total),
        "status": order.status, "payment_status": order.payment_status
    }), 201

@bp.get("/orders/<order_number>")
def order_status(order_number):
    email = request.args.get("email", "").strip().lower()
    if not email:
        return jsonify({"error": "Provide the order email address."}), 400
    order = Order.query.filter_by(order_number=order_number, email=email).first()
    if not order:
        return jsonify({"error": "Order not found."}), 404
    return jsonify({
        "order_number": order.order_number, "customer_name": order.customer_name,
        "total": float(order.total), "status": order.status,
        "payment_status": order.payment_status,
        "items": [{"product_name": i.product_name, "unit_price": float(i.unit_price),
                   "quantity": i.quantity, "line_total": float(i.line_total)} for i in order.items]
    })
