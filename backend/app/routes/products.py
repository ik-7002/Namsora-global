from flask import Blueprint, jsonify, request
from sqlalchemy import or_
from ..models import Product

bp = Blueprint("products", __name__)

@bp.get("/products")
def list_products():
    query = Product.query
    search = request.args.get("q", "").strip()
    category = request.args.get("category", "").strip()
    sort = request.args.get("sort", "featured")
    if search:
        term = f"%{search}%"
        query = query.filter(or_(Product.name.ilike(term), Product.brand.ilike(term), Product.description.ilike(term)))
    if category and category.lower() not in ("all", "all products"):
        query = query.filter(Product.category.ilike(category))
    if sort == "price_asc":
        query = query.order_by(Product.price.asc())
    elif sort == "price_desc":
        query = query.order_by(Product.price.desc())
    elif sort == "name":
        query = query.order_by(Product.name.asc())
    else:
        query = query.order_by(Product.featured.desc(), Product.name.asc())
    return jsonify({"products": [p.to_dict() for p in query.all()]})

@bp.get("/products/<slug>")
def product_detail(slug):
    product = Product.query.filter_by(slug=slug).first()
    if not product:
        return jsonify({"error": "Product not found"}), 404
    return jsonify({"product": product.to_dict()})

@bp.get("/categories")
def categories():
    rows = Product.query.with_entities(Product.category).distinct().order_by(Product.category).all()
    return jsonify({"categories": [row[0] for row in rows]})
