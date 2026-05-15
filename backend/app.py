from flask import Flask
from flask_cors import CORS

from config import MONGO_URI

# Import all routes
from routes.task_routes import task_bp
from routes.action_routes import action_bp
from routes.admin_routes import admin_bp
from routes.auth_routes import auth_bp  # 🔥 make sure this exists

# ✅ Create app FIRST
app = Flask(__name__)

# 🔥 FIXED CORS (important)
CORS(app, resources={r"/*": {"origins": "*"}}, supports_credentials=True)
app.config['CORS_HEADERS'] = 'Content-Type'

# ✅ Register all blueprints
app.register_blueprint(auth_bp, url_prefix='/auth')  # 🔥 required for login
app.register_blueprint(task_bp, url_prefix='/task')
app.register_blueprint(action_bp, url_prefix='/actions')
app.register_blueprint(admin_bp, url_prefix='/admin')

# ---------- ROUTES ----------

@app.route("/")
def home():
    return {"message": "Backend Running"}

@app.route("/check-env")
def check_env():
    return {"mongo_uri": MONGO_URI}

# ---------- RUN ----------

if __name__ == "__main__":
    app.run(debug=True)






