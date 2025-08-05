from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
import mysql.connector
import os
from typing import List
from pydantic import BaseModel

app = FastAPI(title="Cart Service", version="1.0.0")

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
        database="cart_db"
    )

class CartItem(BaseModel):
    product_id: int
    quantity: int

class CartItemResponse(BaseModel):
    id: int
    user_id: str
    product_id: int
    quantity: int

@app.get("/cart/{user_id}", response_model=List[CartItemResponse])
def get_cart(user_id: str):
    db = get_db()
    cursor = db.cursor(dictionary=True)
    
    cursor.execute("SELECT * FROM cart_items WHERE user_id = %s", (user_id,))
    items = cursor.fetchall()
    cursor.close()
    db.close()
    
    return items

@app.post("/cart/{user_id}/add")
def add_to_cart(user_id: str, item: CartItem):
    db = get_db()
    cursor = db.cursor()
    
    # Check if item exists
    cursor.execute("SELECT quantity FROM cart_items WHERE user_id = %s AND product_id = %s", 
                   (user_id, item.product_id))
    existing = cursor.fetchone()
    
    if existing:
        new_quantity = existing[0] + item.quantity
        cursor.execute("UPDATE cart_items SET quantity = %s WHERE user_id = %s AND product_id = %s",
                       (new_quantity, user_id, item.product_id))
    else:
        cursor.execute("INSERT INTO cart_items (user_id, product_id, quantity) VALUES (%s, %s, %s)",
                       (user_id, item.product_id, item.quantity))
    
    db.commit()
    cursor.close()
    db.close()
    
    return {"message": "Item added to cart"}

@app.put("/cart/{user_id}/item/{item_id}")
def update_cart_item(user_id: str, item_id: int, quantity: int):
    db = get_db()
    cursor = db.cursor()
    
    if quantity <= 0:
        cursor.execute("DELETE FROM cart_items WHERE id = %s AND user_id = %s", (item_id, user_id))
    else:
        cursor.execute("UPDATE cart_items SET quantity = %s WHERE id = %s AND user_id = %s",
                       (quantity, item_id, user_id))
    
    db.commit()
    cursor.close()
    db.close()
    
    return {"message": "Cart updated"}

@app.delete("/cart/{user_id}/item/{item_id}")
def remove_from_cart(user_id: str, item_id: int):
    db = get_db()
    cursor = db.cursor()
    
    cursor.execute("DELETE FROM cart_items WHERE id = %s AND user_id = %s", (item_id, user_id))
    db.commit()
    cursor.close()
    db.close()
    
    return {"message": "Item removed from cart"}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8002)