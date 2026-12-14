from app import create_app
from app.extensions import db
from app.models import Product

app = create_app()

PRODUCTS = [
    ("van-houten-signature-chocolate-blocks", "Van Houten Professional Signature Chocolate Blocks", "Van Houten", "Chocolate", 966, 1032, "1 kg", "van-houten-signature-blocks.jpg", True),
    ("van-houten-classic-compound", "Van Houten Professional Compound - Dark, Milk & White", "Van Houten", "Chocolate", 169, 210, "500 g", "van-houten-classic-compound.jpg", True),
    ("morde-chocolate-slab", "Morde Chocolate Slab - Dark, Milk & White", "Morde", "Chocolate", 408, None, "500 g", "morde-chocolate-slab.jpg", True),
    ("van-houten-signature-dark-compound", "Van Houten Professional Signature Dark Compound", "Van Houten", "Chocolate", 449, None, "1 kg", "van-houten-signature-dark-compound.jpg", False),
    ("morde-compound-bar", "Morde Compound Bar - Milk, Dark & White", "Morde", "Chocolate", 199, None, "500 g", "morde-compound-bar.jpg", False),
    ("van-houten-semi-sweet-dark-compound", "Van Houten Signature Dark Compound - Semi Sweet", "Van Houten", "Chocolate", 520, 528, "1 kg", "van-houten-semi-sweet.jpg", False),
    ("morde-flavoured-compound", "Morde Professional Flavoured Compound", "Morde", "Chocolate", 258, None, "500 g", "morde-flavoured-compound.jpg", False),
    ("nutella-hazelnut-cocoa-spread", "Nutella Spread - Hazelnut with Cocoa", "Nutella", "Spreads", 239, None, "Pack of 1", "nutella-spread.jpg", True),
    ("malas-fruit-crush-syrup", "Mala's Fruit Crush Syrup", "Mala's", "Syrups & Crushes", 85, None, "As selected", "malas-fruit-crush.jpg", False),
    ("malas-raspberry-fruit-filling", "Mala's Raspberry Fruit Filling", "Mala's", "Fruit Fillings", 650, None, "1 kg", "malas-raspberry-filling.jpg", False),
    ("malas-cherry-fruit-filling", "Mala's Cherry Fruit Filling", "Mala's", "Fruit Fillings", 500, None, "1 kg", "malas-cherry-filling.jpg", False),
    ("malas-mango-fruit-filling", "Mala's Mango Fruit Filling", "Mala's", "Fruit Fillings", 425, None, "1 kg", "malas-mango-filling.jpg", False),
    ("malas-strawberry-fruit-filling", "Mala's Strawberry Fruit Filling", "Mala's", "Fruit Fillings", 425, None, "1 kg", "malas-strawberry-filling.jpg", False),
    ("malas-blueberry-fruit-filling", "Mala's Blueberry Fruit Filling", "Mala's", "Fruit Fillings", 500, None, "1 kg", "malas-blueberry-filling.jpg", False),
    ("malas-orange-fruit-filling", "Mala's Orange Fruit Filling", "Mala's", "Fruit Fillings", 425, None, "1 kg", "malas-orange-filling.jpg", False),
    ("malas-pineapple-fruit-filling", "Mala's Pineapple Fruit Filling", "Mala's", "Fruit Fillings", 400, None, "1 kg", "malas-pineapple-filling.jpg", False),
]

with app.app_context():
    for slug, name, brand, category, price, old_price, weight, image, featured in PRODUCTS:
        product = Product.query.filter_by(slug=slug).first()
        values = dict(
            name=name, brand=brand, category=category,
            description=f"{name} for baking, desserts and professional kitchen use.",
            price=price, original_price=old_price, weight=weight,
            image_url=f"/images/{image}", featured=featured, in_stock=True
        )
        if product is None:
            product = Product(slug=slug, **values)
            db.session.add(product)
        else:
            for key, value in values.items():
                setattr(product, key, value)
    db.session.commit()
    print(f"Seeded {len(PRODUCTS)} products.")
