from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
import mysql.connector
import os
from typing import List, Optional
from pydantic import BaseModel

app = FastAPI(title="Products Service", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

def get_db():
    try:
        conn = mysql.connector.connect(
            host=os.getenv("DB_HOST", "mysql"),
            user=os.getenv("DB_USER", "root"),
            password=os.getenv("DB_PASSWORD", "rootpassword"),
            database="products_db"
        )
        print("Database connected successfully")
        return conn
    except Exception as e:
        print(f"Database connection error: {e}")
        raise

class Product(BaseModel):
    id: int
    title: str
    price: float
    description: str
    category: str
    image: str
    rating_rate: float
    rating_count: int

@app.get("/products", response_model=List[Product])
def get_products(search: Optional[str] = None, category: Optional[str] = None):
    print(f"Getting products with search: {search}, category: {category}")
    try:
        db = get_db()
        cursor = db.cursor(dictionary=True)
        
        query = "SELECT * FROM products WHERE 1=1"
        params = []
        
        if search:
            query += " AND (title LIKE %s OR description LIKE %s OR category LIKE %s)"
            params.extend([f"%{search}%", f"%{search}%", f"%{search}%"])
        
        if category:
            query += " AND category = %s"
            params.append(category)
        
        print(f"Executing query: {query} with params: {params}")
        cursor.execute(query, params)
        products = cursor.fetchall()
        print(f"Found {len(products)} products")
        cursor.close()
        db.close()
        
        return products
    except Exception as e:
        print(f"Error getting products: {e}")
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/products/{product_id}", response_model=Product)
def get_product(product_id: int):
    db = get_db()
    cursor = db.cursor(dictionary=True)
    
    cursor.execute("SELECT * FROM products WHERE id = %s", (product_id,))
    product = cursor.fetchone()
    cursor.close()
    db.close()
    
    if not product:
        raise HTTPException(status_code=404, detail="Product not found")
    
    return product

@app.get("/categories")
def get_categories():
    db = get_db()
    cursor = db.cursor()
    
    cursor.execute("SELECT DISTINCT category FROM products")
    categories = [row[0] for row in cursor.fetchall()]
    cursor.close()
    db.close()
    
    return categories

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8001)