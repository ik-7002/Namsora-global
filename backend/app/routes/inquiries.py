from flask import Blueprint, jsonify, request
from ..extensions import db
from ..models import Inquiry
from ..utils import clean_text, valid_email

bp = Blueprint("inquiries", __name__)

def save_inquiry(kind):
    data = request.get_json(silent=True) or {}
    name = clean_text(data.get("name"), 120)
    email = clean_text(data.get("email"), 254).lower()
    message = clean_text(data.get("message"), 3000)
    if not name or not email or not message:
        return jsonify({"error": "Name, email and message are required."}), 400
    if not valid_email(email):
        return jsonify({"error": "Enter a valid email address."}), 400
    inquiry = Inquiry(
        inquiry_type=kind, name=name, email=email, message=message,
        phone=clean_text(data.get("phone"), 30),
        subject=clean_text(data.get("subject"), 180),
        business_name=clean_text(data.get("business_name"), 160)
    )
    db.session.add(inquiry)
    db.session.commit()
    return jsonify({"message": "Thank you. Your enquiry has been submitted."}), 201

@bp.post("/contact")
def contact():
    return save_inquiry("contact")

@bp.post("/wholesale")
def wholesale():
    return save_inquiry("wholesale")
