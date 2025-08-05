import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle, Package, Truck } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const OrderSuccessPage = () => {
  useEffect(() => {
    document.title = 'ShopZone - Order Confirmed';
  }, []);

  return (
    <div className="max-w-2xl mx-auto text-center">
      <div className="mb-8">
        <CheckCircle className="h-16 w-16 text-green-500 mx-auto mb-4" />
        <h1 className="text-3xl font-bold mb-2">Order Confirmed!</h1>
        <p className="text-muted-foreground">Thank you for your purchase. Your order has been successfully placed.</p>
      </div>

      <Card className="mb-8">
        <CardHeader>
          <CardTitle>What's Next?</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center gap-4 p-4 bg-muted rounded-lg">
            <Package className="h-8 w-8 text-blue-500" />
            <div className="text-left">
              <h3 className="font-semibold">Order Processing</h3>
              <p className="text-sm text-muted-foreground">We're preparing your items for shipment</p>
            </div>
          </div>
          
          <div className="flex items-center gap-4 p-4 bg-muted rounded-lg">
            <Truck className="h-8 w-8 text-green-500" />
            <div className="text-left">
              <h3 className="font-semibold">Shipping</h3>
              <p className="text-sm text-muted-foreground">You'll receive tracking information via email</p>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="space-y-4">
        <Link to="/account">
          <Button className="w-full">View Order History</Button>
        </Link>
        <Link to="/">
          <Button variant="outline" className="w-full">Continue Shopping</Button>
        </Link>
      </div>
    </div>
  );
};

export default OrderSuccessPage;