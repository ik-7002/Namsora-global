
from flask import Flask
from config import Config

def create_app():
    app = Flask(__name__)
    app.config.from_object(Config)

    # Register API routes here when their
    # blueprint names and definitions are confirmed.

    @app.route("/")
    def home():
        return {
            "message": "Namsora Global API is running!",
            "status": "success"
        }

    @app.route("/health")
    def health():
        return {"status": "healthy"}, 200

    return app
