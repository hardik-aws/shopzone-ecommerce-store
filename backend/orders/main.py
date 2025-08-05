from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
import mysql.connector
import os
from typing import List, Optional
from pydantic import BaseModel
import uuid
from datetime import datetime

app = FastAPI(title="Orders Service", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

def get_db():
    return mysql.connector.connect(
        host=os.getenv("DB_HOST", "mysql"),
        user=os.getenv("DB_USER", "root"),
        password=os.getenv("DB_PASSWORD", "rootpassword"),
        database="orders_db"
    )

class OrderItem(BaseModel):
    product_id: int
    title: str
    price: float
    quantity: int

class CreateOrder(BaseModel):
    user_id: str
    items: List[OrderItem]
    shipping_address: str

class Order(BaseModel):
    id: str
    user_id: str
    total: float
    status: str
    created_at: datetime
    shipping_address: str

@app.get("/orders", response_model=List[Order])
def get_orders(user_id: Optional[str] = None):
    db = get_db()
    cursor = db.cursor(dictionary=True)
    
    if user_id:
        cursor.execute("SELECT * FROM orders WHERE user_id = %s ORDER BY created_at DESC", (user_id,))
    else:
        cursor.execute("SELECT * FROM orders ORDER BY created_at DESC")
    
    orders = cursor.fetchall()
    cursor.close()
    db.close()
    
    return orders

@app.post("/orders", response_model=Order)
def create_order(order: CreateOrder):
    db = get_db()
    cursor = db.cursor()
    
    order_id = str(uuid.uuid4())
    total = sum(item.price * item.quantity for item in order.items)
    
    # Create order
    cursor.execute(
        "INSERT INTO orders (id, user_id, total, status, shipping_address) VALUES (%s, %s, %s, %s, %s)",
        (order_id, order.user_id, total, "processing", order.shipping_address)
    )
    
    # Add order items
    for item in order.items:
        cursor.execute(
            "INSERT INTO order_items (order_id, product_id, title, price, quantity) VALUES (%s, %s, %s, %s, %s)",
            (order_id, item.product_id, item.title, item.price, item.quantity)
        )
    
    db.commit()
    cursor.close()
    db.close()
    
    return {
        "id": order_id,
        "user_id": order.user_id,
        "total": total,
        "status": "processing",
        "created_at": datetime.now(),
        "shipping_address": order.shipping_address
    }

@app.get("/orders/{order_id}", response_model=Order)
def get_order(order_id: str):
    db = get_db()
    cursor = db.cursor(dictionary=True)
    
    cursor.execute("SELECT * FROM orders WHERE id = %s", (order_id,))
    order = cursor.fetchone()
    cursor.close()
    db.close()
    
    if not order:
        raise HTTPException(status_code=404, detail="Order not found")
    
    return order

@app.get("/orders/{order_id}/items")
def get_order_items(order_id: str):
    db = get_db()
    cursor = db.cursor(dictionary=True)
    
    cursor.execute("SELECT * FROM order_items WHERE order_id = %s", (order_id,))
    items = cursor.fetchall()
    cursor.close()
    db.close()
    
    return items

@app.put("/orders/{order_id}/status")
def update_order_status(order_id: str, status: str):
    db = get_db()
    cursor = db.cursor()
    
    cursor.execute("UPDATE orders SET status = %s WHERE id = %s", (status, order_id))
    db.commit()
    cursor.close()
    db.close()
    
    return {"message": "Order status updated"}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8003)