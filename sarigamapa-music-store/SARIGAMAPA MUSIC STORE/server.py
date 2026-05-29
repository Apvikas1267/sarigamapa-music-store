from flask import Flask, request, jsonify
from flask_cors import CORS
import sqlite3
import os

app = Flask(__name__)
CORS(app)  # Allows your HTML file (opened locally) to call this API

DB_PATH = "music_store_orders.db"


# ── Create the orders table if it doesn't exist yet ──────────────────────────
def init_db():
    with sqlite3.connect(DB_PATH) as conn:
        conn.execute("""
            CREATE TABLE IF NOT EXISTS orders (
                id               INTEGER PRIMARY KEY AUTOINCREMENT,
                invoice_number   TEXT    NOT NULL,
                order_date       TEXT    NOT NULL,
                customer_name    TEXT    NOT NULL,
                customer_phone   TEXT    NOT NULL,
                customer_email   TEXT    NOT NULL,
                shipping_address TEXT    NOT NULL,
                payment_method   TEXT    NOT NULL,
                products         TEXT    NOT NULL,
                subtotal         REAL    NOT NULL,
                discount_pct     INTEGER NOT NULL,
                discount_amount  REAL    NOT NULL,
                final_paid       REAL    NOT NULL,
                created_at       DATETIME DEFAULT CURRENT_TIMESTAMP
            )
        """)
        conn.commit()


# ── POST /save-order ──────────────────────────────────────────────────────────
@app.route("/save-order", methods=["POST"])
def save_order():
    data = request.get_json()

    if not data:
        return jsonify({"error": "No JSON body received"}), 400

    required = [
        "invoice_number", "order_date", "customer_name", "customer_phone",
        "customer_email", "shipping_address", "payment_method", "products",
        "subtotal", "discount_pct", "discount_amount", "final_paid"
    ]
    missing = [f for f in required if f not in data]
    if missing:
        return jsonify({"error": f"Missing fields: {missing}"}), 400

    with sqlite3.connect(DB_PATH) as conn:
        conn.execute("""
            INSERT INTO orders (
                invoice_number, order_date, customer_name, customer_phone,
                customer_email, shipping_address, payment_method, products,
                subtotal, discount_pct, discount_amount, final_paid
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        """, (
            data["invoice_number"],
            data["order_date"],
            data["customer_name"],
            data["customer_phone"],
            data["customer_email"],
            data["shipping_address"],
            data["payment_method"],
            data["products"],          # e.g. "Roland FP-30X (x2) | Yamaha P-45"
            data["subtotal"],
            data["discount_pct"],
            data["discount_amount"],
            data["final_paid"]
        ))
        conn.commit()

    print(f"[✓] Order saved → {data['invoice_number']} | {data['customer_name']} | ₹{data['final_paid']}")
    return jsonify({"success": True, "invoice": data["invoice_number"]}), 201


# ── GET /orders  (optional: view all orders in browser) ──────────────────────
@app.route("/orders", methods=["GET"])
def get_orders():
    with sqlite3.connect(DB_PATH) as conn:
        conn.row_factory = sqlite3.Row
        rows = conn.execute("SELECT * FROM orders ORDER BY created_at DESC").fetchall()
    return jsonify([dict(r) for r in rows])


if __name__ == "__main__":
    init_db()
    print("Music Store Order Server running at http://localhost:5000")
    print(f"Database → {os.path.abspath(DB_PATH)}")
    app.run(debug=True, port=5000)