"use client";

"use client";

import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";

interface Order {
  id: number;
  clientName: string;
  fabricType: string;
  quantity: number;
  status: 'Pending' | 'In Production' | 'Completed';
  date: string;
}

interface FactoryItem {
  id: number;
  machineName: string;
  workerAssigned: string;
  productionCapacity: number;
  status: 'Active' | 'Maintenance' | 'Idle';
  schedule: string;
}

interface Client {
  id: number;
  name: string;
  contactEmail: string;
  phone: string;
  totalOrders: number;
  lastOrderDate: string;
}

interface FabricStock {
  id: number;
  type: string;
  quantity: number;
  supplier: string;
  pricePerUnit: number;
  expiryDate: string;
}

interface TextileStock {
  id: number;
  type: string;
  quantity: number;
  color: string;
  size: string;
  pricePerUnit: number;
}

type Section = 'orders' | 'factory' | 'clients' | 'fabricStock' | 'textileStock';
type Item = Order | FactoryItem | Client | FabricStock | TextileStock;

const generateDummyOrders = (): Order[] => {
  const statuses: Order['status'][] = ['Pending', 'In Production', 'Completed'];
  const orders: Order[] = [];
  for (let i = 1; i <= 105; i++) {
    orders.push({
      id: i,
      clientName: `Client ${i}`,
      fabricType: `Cotton Blend ${i % 5 + 1}`,
      quantity: Math.floor(Math.random() * 1000) + 100,
      status: statuses[Math.floor(Math.random() * statuses.length)],
      date: `2023-${String(Math.floor(Math.random() * 12) + 1).padStart(2, '0')}-01`,
    });
  }
  return orders;
};

const generateDummyFactory = (): FactoryItem[] => {
  const statuses: FactoryItem['status'][] = ['Active', 'Maintenance', 'Idle'];
  const factoryItems: FactoryItem[] = [];
  for (let i = 1; i <= 105; i++) {
    factoryItems.push({
      id: i,
      machineName: `Machine ${i}`,
      workerAssigned: `Worker ${i % 10 + 1}`,
      productionCapacity: Math.floor(Math.random() * 5000) + 1000,
      status: statuses[Math.floor(Math.random() * statuses.length)],
      schedule: `Shift ${i % 3 + 1} - 8 hours`,
    });
  }
  return factoryItems;
};

const generateDummyClients = (): Client[] => {
  const clients: Client[] = [];
  for (let i = 1; i <= 105; i++) {
    clients.push({
      id: i,
      name: `Client Name ${i}`,
      contactEmail: `client${i}@example.com`,
      phone: `+1-555-${String(i).padStart(3, '0')}`,
      totalOrders: Math.floor(Math.random() * 50) + 1,
      lastOrderDate: `2023-${String(Math.floor(Math.random() * 12) + 1).padStart(2, '0')}-15`,
    });
  }
  return clients;
};

const generateDummyFabricStock = (): FabricStock[] => {
  const fabricStock: FabricStock[] = [];
  for (let i = 1; i <= 105; i++) {
    fabricStock.push({
      id: i,
      type: `Fabric Type ${i % 7 + 1}`,
      quantity: Math.floor(Math.random() * 10000) + 500,
      supplier: `Supplier ${i % 4 + 1}`,
      pricePerUnit: Math.floor(Math.random() * 50) + 10,
      expiryDate: `2024-${String(Math.floor(Math.random() * 12) + 1).padStart(2, '0')}-30`,
    });
  }
  return fabricStock;
};

const generateDummyTextileStock = (): TextileStock[] => {
  const textileStock: TextileStock[] = [];
  for (let i = 1; i <= 105; i++) {
    textileStock.push({
      id: i,
      type: `Textile Type ${i % 6 + 1}`,
      quantity: Math.floor(Math.random() * 2000) + 200,
      color: `Color ${['Red', 'Blue', 'Green', 'Yellow', 'Black'][i % 5]}`,
      size: `Size ${i % 8 + 1}`,
      pricePerUnit: Math.floor(Math.random() * 100) + 20,
    });
  }
  return textileStock;
};

const TextileCompanyDashboard: React.FC = () => {
  const [currentSection, setCurrentSection] = useState<Section>('orders');
  const [orders, setOrders] = useState<Order[]>(generateDummyOrders());
  const [factoryItems, setFactoryItems] = useState<FactoryItem[]>(generateDummyFactory());
  const [clients, setClients] = useState<Client[]>(generateDummyClients());
  const [fabricStock, setFabricStock] = useState<FabricStock[]>(generateDummyFabricStock());
  const [textileStock, setTextileStock] = useState<TextileStock[]>(generateDummyTextileStock());
  const [editingItem, setEditingItem] = useState<Item | null>(null);
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState<Record<string, any>>({});

  const getCurrentData = () => {
    switch (currentSection) {
      case 'orders': return orders;
      case 'factory': return factoryItems;
      case 'clients': return clients;
      case 'fabricStock': return fabricStock;
      case 'textileStock': return textileStock;
      default: return [];
    }
  };

  const updateCurrentData = (newData: Item[]) => {
    switch (currentSection) {
      case 'orders': setOrders(newData as Order[]); break;
      case 'factory': setFactoryItems(newData as FactoryItem[]); break;
      case 'clients': setClients(newData as Client[]); break;
      case 'fabricStock': setFabricStock(newData as FabricStock[]); break;
      case 'textileStock': setTextileStock(newData as TextileStock[]); break;
    }
  };

  const openEditModal = (item: Item) => {
    setEditingItem(item);
    setFormData({ ...item });
    setShowModal(true);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSelectChange = (name: string, value: string) => {
    setFormData({ ...formData, [name]: value });
  };

  const handleNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: parseFloat(e.target.value) || 0 });
  };

  const saveChanges = () => {
    if (editingItem && formData.id !== undefined) {
      const currentData = getCurrentData();
      const updatedData = currentData.map((item) =>
        item.id === formData.id ? { ...item, ...formData } : item
      );
      updateCurrentData(updatedData);
      setShowModal(false);
      setEditingItem(null);
      setFormData({});
    }
  };

  const closeModal = () => {
    setShowModal(false);
    setEditingItem(null);
    setFormData({});
  };

  const renderTableHeaders = () => {
    switch (currentSection) {
      case 'orders':
        return (
          <tr className="bg-primary text-primary-foreground">
            <th className="px-4 py-2 text-left">ID</th>
            <th className="px-4 py-2 text-left">Client</th>
            <th className="px-4 py-2 text-left">Fabric Type</th>
            <th className="px-4 py-2 text-left">Quantity</th>
            <th className="px-4 py-2 text-left">Status</th>
            <th className="px-4 py-2 text-left">Date</th>
            <th className="px-4 py-2 text-left">Actions</th>
          </tr>
        );
      case 'factory':
        return (
          <tr className="bg-primary text-primary-foreground">
            <th className="px-4 py-2 text-left">ID</th>
            <th className="px-4 py-2 text-left">Machine</th>
            <th className="px-4 py-2 text-left">Worker</th>
            <th className="px-4 py-2 text-left">Capacity</th>
            <th className="px-4 py-2 text-left">Status</th>
            <th className="px-4 py-2 text-left">Schedule</th>
            <th className="px-4 py-2 text-left">Actions</th>
          </tr>
        );
      case 'clients':
        return (
          <tr className="bg-primary text-primary-foreground">
            <th className="px-4 py-2 text-left">ID</th>
            <th className="px-4 py-2 text-left">Name</th>
            <th className="px-4 py-2 text-left">Email</th>
            <th className="px-4 py-2 text-left">Phone</th>
            <th className="px-4 py-2 text-left">Total Orders</th>
            <th className="px-4 py-2 text-left">Last Order</th>
            <th className="px-4 py-2 text-left">Actions</th>
          </tr>
        );
      case 'fabricStock':
        return (
          <tr className="bg-primary text-primary-foreground">
            <th className="px-4 py-2 text-left">ID</th>
            <th className="px-4 py-2 text-left">Type</th>
            <th className="px-4 py-2 text-left">Quantity</th>
            <th className="px-4 py-2 text-left">Supplier</th>
            <th className="px-4 py-2 text-left">Price/Unit</th>
            <th className="px-4 py-2 text-left">Expiry</th>
            <th className="px-4 py-2 text-left">Actions</th>
          </tr>
        );
      case 'textileStock':
        return (
          <tr className="bg-primary text-primary-foreground">
            <th className="px-4 py-2 text-left">ID</th>
            <th className="px-4 py-2 text-left">Type</th>
            <th className="px-4 py-2 text-left">Quantity</th>
            <th className="px-4 py-2 text-left">Color</th>
            <th className="px-4 py-2 text-left">Size</th>
            <th className="px-4 py-2 text-left">Price/Unit</th>
            <th className="px-4 py-2 text-left">Actions</th>
          </tr>
        );
    }
  };

  const renderTableRow = (item: Item, index: number) => {
    switch (currentSection) {
      case 'orders':
        const order = item as Order;
        return (
          <tr key={order.id} className={index % 2 === 0 ? 'bg-muted' : 'bg-background'}>
            <td className="px-4 py-2">{order.id}</td>
            <td className="px-4 py-2">{order.clientName}</td>
            <td className="px-4 py-2">{order.fabricType}</td>
            <td className="px-4 py-2">{order.quantity}</td>
            <td className="px-4 py-2">
              <span className={`px-2 py-1 rounded text-xs ${order.status === 'Completed' ? 'bg-accent text-accent-foreground' : order.status === 'Pending' ? 'bg-destructive text-destructive-foreground' : 'bg-primary text-primary-foreground'}`}>
                {order.status}
              </span>
            </td>
            <td className="px-4 py-2">{order.date}</td>
            <td className="px-4 py-2">
              <Button variant="outline" size="sm" onClick={() => openEditModal(order)}>Edit</Button>
            </td>
          </tr>
        );
      case 'factory':
        const factory = item as FactoryItem;
        return (
          <tr key={factory.id} className={index % 2 === 0 ? 'bg-muted' : 'bg-background'}>
            <td className="px-4 py-2">{factory.id}</td>
            <td className="px-4 py-2">{factory.machineName}</td>
            <td className="px-4 py-2">{factory.workerAssigned}</td>
            <td className="px-4 py-2">{factory.productionCapacity}</td>
            <td className="px-4 py-2">
              <span className={`px-2 py-1 rounded text-xs ${factory.status === 'Active' ? 'bg-accent text-accent-foreground' : factory.status === 'Maintenance' ? 'bg-destructive text-destructive-foreground' : 'bg-primary text-primary-foreground'}`}>
                {factory.status}
              </span>
            </td>
            <td className="px-4 py-2">{factory.schedule}</td>
            <td className="px-4 py-2">
              <Button variant="outline" size="sm" onClick={() => openEditModal(factory)}>Edit</Button>
            </td>
          </tr>
        );
      case 'clients':
        const client = item as Client;
        return (
          <tr key={client.id} className={index % 2 === 0 ? 'bg-muted' : 'bg-background'}>
            <td className="px-4 py-2">{client.id}</td>
            <td className="px-4 py-2">{client.name}</td>
            <td className="px-4 py-2">{client.contactEmail}</td>
            <td className="px-4 py-2">{client.phone}</td>
            <td className="px-4 py-2">{client.totalOrders}</td>
            <td className="px-4 py-2">{client.lastOrderDate}</td>
            <td className="px-4 py-2">
              <Button variant="outline" size="sm" onClick={() => openEditModal(client)}>Edit</Button>
            </td>
          </tr>
        );
      case 'fabricStock':
        const fabric = item as FabricStock;
        return (
          <tr key={fabric.id} className={index % 2 === 0 ? 'bg-muted' : 'bg-background'}>
            <td className="px-4 py-2">{fabric.id}</td>
            <td className="px-4 py-2">{fabric.type}</td>
            <td className="px-4 py-2">{fabric.quantity}</td>
            <td className="px-4 py-2">{fabric.supplier}</td>
            <td className="px-4 py-2">${fabric.pricePerUnit}</td>
            <td className="px-4 py-2">{fabric.expiryDate}</td>
            <td className="px-4 py-2">
              <Button variant="outline" size="sm" onClick={() => openEditModal(fabric)}>Edit</Button>
            </td>
          </tr>
        );
      case 'textileStock':
        const textile = item as TextileStock;
        return (
          <tr key={textile.id} className={index % 2 === 0 ? 'bg-muted' : 'bg-background'}>
            <td className="px-4 py-2">{textile.id}</td>
            <td className="px-4 py-2">{textile.type}</td>
            <td className="px-4 py-2">{textile.quantity}</td>
            <td className="px-4 py-2">{textile.color}</td>
            <td className="px-4 py-2">{textile.size}</td>
            <td className="px-4 py-2">${textile.pricePerUnit}</td>
            <td className="px-4 py-2">
              <Button variant="outline" size="sm" onClick={() => openEditModal(textile)}>Edit</Button>
            </td>
          </tr>
        );
    }
  };

  const renderEditForm = () => {
    switch (currentSection) {
      case 'orders':
        const orderData = formData as Order;
        return (
          <div className="space-y-4">
            <div>
              <Label htmlFor="clientName">Client Name</Label>
              <Input id="clientName" name="clientName" value={orderData.clientName || ''} onChange={handleInputChange} />
            </div>
            <div>
              <Label htmlFor="fabricType">Fabric Type</Label>
              <Input id="fabricType" name="fabricType" value={orderData.fabricType || ''} onChange={handleInputChange} />
            </div>
            <div>
              <Label htmlFor="quantity">Quantity</Label>
              <Input id="quantity" name="quantity" type="number" value={orderData.quantity || 0} onChange={handleNumberChange} />
            </div>
            <div>
              <Label htmlFor="status">Status</Label>
              <Select value={orderData.status || 'Pending'} onValueChange={(v) => handleSelectChange('status', v)}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Pending">Pending</SelectItem>
                  <SelectItem value="In Production">In Production</SelectItem>
                  <SelectItem value="Completed">Completed</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="date">Date</Label>
              <Input id="date" name="date" type="date" value={orderData.date || ''} onChange={handleInputChange} />
            </div>
          </div>
        );
      case 'factory':
        const factoryData = formData as FactoryItem;
        return (
          <div className="space-y-4">
            <div>
              <Label htmlFor="machineName">Machine Name</Label>
              <Input id="machineName" name="machineName" value={factoryData.machineName || ''} onChange={handleInputChange} />
            </div>
            <div>
              <Label htmlFor="workerAssigned">Worker Assigned</Label>
              <Input id="workerAssigned" name="workerAssigned" value={factoryData.workerAssigned || ''} onChange={handleInputChange} />
            </div>
            <div>
              <Label htmlFor="productionCapacity">Production Capacity</Label>
              <Input id="productionCapacity" name="productionCapacity" type="number" value={factoryData.productionCapacity || 0} onChange={handleNumberChange} />
            </div>
            <div>
              <Label htmlFor="status">Status</Label>
              <Select value={factoryData.status || 'Active'} onValueChange={(v) => handleSelectChange('status', v)}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Active">Active</SelectItem>
                  <SelectItem value="Maintenance">Maintenance</SelectItem>
                  <SelectItem value="Idle">Idle</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="schedule">Schedule</Label>
              <Input id="schedule" name="schedule" value={factoryData.schedule || ''} onChange={handleInputChange} />
            </div>
          </div>
        );
      case 'clients':
        const clientData = formData as Client;
        return (
          <div className="space-y-4">
            <div>
              <Label htmlFor="name">Name</Label>
              <Input id="name" name="name" value={clientData.name || ''} onChange={handleInputChange} />
            </div>
            <div>
              <Label htmlFor="contactEmail">Email</Label>
              <Input id="contactEmail" name="contactEmail" type="email" value={clientData.contactEmail || ''} onChange={handleInputChange} />
            </div>
            <div>
              <Label htmlFor="phone">Phone</Label>
              <Input id="phone" name="phone" value={clientData.phone || ''} onChange={handleInputChange} />
            </div>
            <div>
              <Label htmlFor="totalOrders">Total Orders</Label>
              <Input id="totalOrders" name="totalOrders" type="number" value={clientData.totalOrders || 0} onChange={handleNumberChange} />
            </div>
            <div>
              <Label htmlFor="lastOrderDate">Last Order Date</Label>
              <Input id="lastOrderDate" name="lastOrderDate" type="date" value={clientData.lastOrderDate || ''} onChange={handleInputChange} />
            </div>
          </div>
        );
      case 'fabricStock':
        const fabricData = formData as FabricStock;
        return (
          <div className="space-y-4">
            <div>
              <Label htmlFor="type">Type</Label>
              <Input id="type" name="type" value={fabricData.type || ''} onChange={handleInputChange} />
            </div>
            <div>
              <Label htmlFor="quantity">Quantity</Label>
              <Input id="quantity" name="quantity" type="number" value={fabricData.quantity || 0} onChange={handleNumberChange} />
            </div>
            <div>
              <Label htmlFor="supplier">Supplier</Label>
              <Input id="supplier" name="supplier" value={fabricData.supplier || ''} onChange={handleInputChange} />
            </div>
            <div>
              <Label htmlFor="pricePerUnit">Price Per Unit</Label>
              <Input id="pricePerUnit" name="pricePerUnit" type="number" step="0.01" value={fabricData.pricePerUnit || 0} onChange={handleNumberChange} />
            </div>
            <div>
              <Label htmlFor="expiryDate">Expiry Date</Label>
              <Input id="expiryDate" name="expiryDate" type="date" value={fabricData.expiryDate || ''} onChange={handleInputChange} />
            </div>
          </div>
        );
      case 'textileStock':
        const textileData = formData as TextileStock;
        return (
          <div className="space-y-4">
            <div>
              <Label htmlFor="type">Type</Label>
              <Input id="type" name="type" value={textileData.type || ''} onChange={handleInputChange} />
            </div>
            <div>
              <Label htmlFor="quantity">Quantity</Label>
              <Input id="quantity" name="quantity" type="number" value={textileData.quantity || 0} onChange={handleNumberChange} />
            </div>
            <div>
              <Label htmlFor="color">Color</Label>
              <Input id="color" name="color" value={textileData.color || ''} onChange={handleInputChange} />
            </div>
            <div>
              <Label htmlFor="size">Size</Label>
              <Input id="size" name="size" value={textileData.size || ''} onChange={handleInputChange} />
            </div>
            <div>
              <Label htmlFor="pricePerUnit">Price Per Unit</Label>
              <Input id="pricePerUnit" name="pricePerUnit" type="number" step="0.01" value={textileData.pricePerUnit || 0} onChange={handleNumberChange} />
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  const sectionTitle = {
    orders: 'Orders Management',
    factory: 'Factory Operations',
    clients: 'Clients Directory',
    fabricStock: 'Fabric Stock Inventory',
    textileStock: 'Textile Stock Inventory',
  }[currentSection];

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="bg-primary text-primary-foreground p-4">
        <h1 className="text-2xl font-bold">Textile Company Dashboard</h1>
      </header>

      <nav className="border-b border-border p-4">
        <div className="flex space-x-4 flex-wrap gap-2">
          {(['orders', 'factory', 'clients', 'fabricStock', 'textileStock'] as Section[]).map((section) => (
            <Button
              key={section}
              variant={currentSection === section ? 'default' : 'outline'}
              onClick={() => setCurrentSection(section)}
              className="capitalize"
            >
              {section.replace(/([A-Z])/g, ' $1').trim()}
            </Button>
          ))}
        </div>
      </nav>

      <main className="p-6">
        <Card>
          <CardHeader>
            <CardTitle>{sectionTitle}</CardTitle>
            <CardDescription>Manage and modify your {currentSection} data. Each section contains over 100 items.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto max-h-[70vh] overflow-y-auto">
              <table className="w-full table-auto border-collapse border border-border">
                <thead>{renderTableHeaders()}</thead>
                <tbody>
                  {getCurrentData().map(renderTableRow)}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </main>

      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <Card className="w-full max-w-md max-h-[80vh] overflow-y-auto">
            <CardHeader>
              <CardTitle>Edit {currentSection.replace(/([A-Z])/g, ' $1').trim()}</CardTitle>
              <CardDescription>Modify the selected item details below.</CardDescription>
            </CardHeader>
            <CardContent className="p-6">
              {renderEditForm()}
            </CardContent>
            <div className="p-6 border-t border-border space-x-2 flex justify-end">
              <Button variant="outline" onClick={closeModal}>Cancel</Button>
              <Button onClick={saveChanges}>Save Changes</Button>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
};

export default TextileCompanyDashboard;
