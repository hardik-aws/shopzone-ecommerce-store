#!/bin/bash

# Deploy MySQL first
helm install mysql ./helm/mysql

# Wait for MySQL to be ready
echo "Waiting for MySQL to be ready..."
sleep 30

# Deploy all services using Helm
helm install frontend ./frontend/helm
helm install products ./backend/products/helm
helm install cart ./backend/cart/helm
helm install orders ./backend/orders/helm
helm install users ./backend/users/helm

echo "All services deployed successfully!"