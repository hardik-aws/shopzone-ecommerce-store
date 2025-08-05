
import { useState, useEffect } from 'react';
import { api } from '@/services/api';
import { User, Package, Heart, Settings, CreditCard, MapPin, Bell, Shield, LogOut } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Avatar, Avatar as AvatarComponent } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';

const AccountPage = () => {
  useEffect(() => {
    document.title = 'ShopZone - My Account';
  }, []);
  const [user, setUser] = useState({
    name: 'John Doe',
    email: 'john.doe@example.com',
    phone: '+1 (555) 123-4567',
    avatar: '/placeholder.svg'
  });

  const [orders, setOrders] = useState([]);
  const [orderItems, setOrderItems] = useState({});

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const userOrders = await api.orders.getAll('user-1');
        setOrders(userOrders);
        
        // Fetch order items for each order
        const itemsMap = {};
        for (const order of userOrders) {
          try {
            const items = await api.orders.getItems(order.id);
            itemsMap[order.id] = items;
          } catch (error) {
            console.error(`Failed to fetch items for order ${order.id}:`, error);
          }
        }
        setOrderItems(itemsMap);
      } catch (error) {
        console.error('Failed to fetch orders:', error);
      }
    };
    fetchOrders();
  }, []);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'delivered': return 'bg-green-100 text-green-800';
      case 'shipped': return 'bg-blue-100 text-blue-800';
      case 'processing': return 'bg-yellow-100 text-yellow-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="max-w-6xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold">My Account</h1>
        <p className="text-muted-foreground">Manage your profile and view your order history</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Profile Sidebar */}
        <div className="lg:col-span-1">
          <Card>
            <CardContent className="pt-6">
              <div className="flex flex-col items-center text-center">
                <AvatarComponent className="h-20 w-20 mb-4">
                  <img src={user.avatar} alt={user.name} className="rounded-full" />
                </AvatarComponent>
                <h3 className="font-semibold text-lg">{user.name}</h3>
                <p className="text-sm text-muted-foreground mb-4">{user.email}</p>
                <Badge variant="secondary" className="mb-6">Premium Member</Badge>
                
                <nav className="w-full space-y-2">
                  <Button variant="ghost" className="w-full justify-start gap-2" onClick={() => document.querySelector('[value="profile"]')?.click()}>
                    <User className="h-4 w-4" />
                    Profile
                  </Button>
                  <Button variant="ghost" className="w-full justify-start gap-2" onClick={() => document.querySelector('[value="orders"]')?.click()}>
                    <Package className="h-4 w-4" />
                    Orders
                  </Button>
                  <Button variant="ghost" className="w-full justify-start gap-2" onClick={() => document.querySelector('[value="wishlist"]')?.click()}>
                    <Heart className="h-4 w-4" />
                    Wishlist
                  </Button>
                  <Button variant="ghost" className="w-full justify-start gap-2" onClick={() => document.querySelector('[value="payment"]')?.click()}>
                    <CreditCard className="h-4 w-4" />
                    Payment
                  </Button>
                  <Button variant="ghost" className="w-full justify-start gap-2" onClick={() => document.querySelector('[value="addresses"]')?.click()}>
                    <MapPin className="h-4 w-4" />
                    Addresses
                  </Button>
                  <Button variant="ghost" className="w-full justify-start gap-2" onClick={() => document.querySelector('[value="settings"]')?.click()}>
                    <Settings className="h-4 w-4" />
                    Settings
                  </Button>
                </nav>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <div className="lg:col-span-3">
          <Tabs defaultValue="profile" className="w-full">
            <TabsList className="grid w-full grid-cols-6">
              <TabsTrigger value="profile">Profile</TabsTrigger>
              <TabsTrigger value="orders">Orders</TabsTrigger>
              <TabsTrigger value="wishlist">Wishlist</TabsTrigger>
              <TabsTrigger value="payment">Payment</TabsTrigger>
              <TabsTrigger value="addresses">Addresses</TabsTrigger>
              <TabsTrigger value="settings">Settings</TabsTrigger>
            </TabsList>

            <TabsContent value="profile" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Personal Information</CardTitle>
                  <CardDescription>Update your profile information</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="name">Full Name</Label>
                      <Input id="name" value={user.name} onChange={(e) => setUser({...user, name: e.target.value})} />
                    </div>
                    <div>
                      <Label htmlFor="email">Email</Label>
                      <Input id="email" type="email" value={user.email} onChange={(e) => setUser({...user, email: e.target.value})} />
                    </div>
                    <div>
                      <Label htmlFor="phone">Phone</Label>
                      <Input id="phone" value={user.phone} onChange={(e) => setUser({...user, phone: e.target.value})} />
                    </div>
                    <div>
                      <Label htmlFor="birthdate">Birth Date</Label>
                      <Input id="birthdate" type="date" />
                    </div>
                  </div>
                  <Button className="mt-4">Save Changes</Button>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="orders" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Order History</CardTitle>
                  <CardDescription>Track and manage your orders</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {orders.length > 0 ? orders.map((order) => (
                      <div key={order.id} className="p-4 border rounded-lg space-y-3">
                        <div className="flex items-center justify-between">
                          <div>
                            <h4 className="font-semibold">{order.id}</h4>
                            <p className="text-sm text-muted-foreground">{new Date(order.created_at).toLocaleDateString()}</p>
                          </div>
                          <div className="text-right">
                            <Badge className={getStatusColor(order.status)}>
                              {order.status}
                            </Badge>
                            <p className="font-semibold mt-2">${order.total}</p>
                          </div>
                        </div>
                        
                        {orderItems[order.id] && (
                          <div className="space-y-2">
                            <p className="text-sm font-medium text-muted-foreground">Items:</p>
                            {orderItems[order.id].map((item, index) => (
                              <div key={index} className="flex items-center justify-between text-sm">
                                <button 
                                  onClick={() => window.location.href = `/products/${item.title.toLowerCase().replace(/\s+/g, '-')}`}
                                  className="text-primary hover:underline text-left"
                                >
                                  {item.title} (x{item.quantity})
                                </button>
                                <span>${(item.price * item.quantity).toFixed(2)}</span>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    )) : (
                      <p className="text-muted-foreground text-center py-8">No orders found</p>
                    )}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="wishlist" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Wishlist</CardTitle>
                  <CardDescription>Items you've saved for later</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="text-center py-12">
                    <Heart className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                    <h3 className="text-lg font-semibold mb-2">Your wishlist is empty</h3>
                    <p className="text-muted-foreground">Save items you love to buy them later</p>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="payment" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Payment Methods</CardTitle>
                  <CardDescription>Manage your payment options</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="text-center py-8">
                    <p className="text-muted-foreground">No payment methods added</p>
                    <Button variant="outline" className="mt-4">Add Payment Method</Button>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="addresses" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Shipping Addresses</CardTitle>
                  <CardDescription>Manage your delivery addresses</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="text-center py-8">
                    <p className="text-muted-foreground">No addresses saved</p>
                    <Button variant="outline" className="mt-4">Add Address</Button>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="settings" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Account Settings</CardTitle>
                  <CardDescription>Manage your account preferences</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <Bell className="h-5 w-5" />
                      <div>
                        <p className="font-medium">Email Notifications</p>
                        <p className="text-sm text-muted-foreground">Receive updates about your orders</p>
                      </div>
                    </div>
                    <Button variant="outline" size="sm">Configure</Button>
                  </div>
                  
                  <Separator />
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <Shield className="h-5 w-5" />
                      <div>
                        <p className="font-medium">Security Settings</p>
                        <p className="text-sm text-muted-foreground">Manage your password and security</p>
                      </div>
                    </div>
                    <Button variant="outline" size="sm">Update</Button>
                  </div>
                  
                  <Separator />
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <LogOut className="h-5 w-5 text-destructive" />
                      <div>
                        <p className="font-medium">Sign Out</p>
                        <p className="text-sm text-muted-foreground">Sign out of your account</p>
                      </div>
                    </div>
                    <Button variant="destructive" size="sm">Sign Out</Button>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
};

export default AccountPage;
