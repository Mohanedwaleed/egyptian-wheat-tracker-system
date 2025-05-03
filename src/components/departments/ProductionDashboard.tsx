
import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { BarChart, LineChart } from 'recharts';
import { Wheat, ShoppingCart, Database, ShieldCheck } from 'lucide-react';

const wheatSourceData = [
  { name: 'Local', value: 35 },
  { name: 'Import', value: 65 },
];

const qualityData = [
  { name: 'Moisture', target: 14, actual: 13.8 },
  { name: 'Protein', target: 12, actual: 12.2 },
  { name: 'Gluten', target: 25, actual: 24.5 },
  { name: 'Impurities', target: 2, actual: 1.8 },
];

const supplierData = [
  { id: 'SUP-001', name: 'National Farmers Association', type: 'Local', rating: 'A', lastDelivery: '2023-06-10', volume: 450 },
  { id: 'SUP-002', name: 'European Wheat Exports Co.', type: 'Import', rating: 'A+', lastDelivery: '2023-06-08', volume: 1200 },
  { id: 'SUP-003', name: 'Delta Agricultural Group', type: 'Local', rating: 'B+', lastDelivery: '2023-06-05', volume: 320 },
  { id: 'SUP-004', name: 'Black Sea Trading Ltd.', type: 'Import', rating: 'A', lastDelivery: '2023-06-01', volume: 980 },
];

const inventoryData = [
  { id: 'INV-001', type: 'Hard Red Wheat', source: 'Local', quantity: 1250, quality: 'Grade A' },
  { id: 'INV-002', type: 'Soft White Wheat', source: 'Import', quantity: 1800, quality: 'Grade A' },
  { id: 'INV-003', type: 'Durum Wheat', source: 'Import', quantity: 950, quality: 'Grade B+' },
  { id: 'INV-004', type: 'Mixed Wheat', source: 'Local', quantity: 750, quality: 'Grade B' },
];

const monthlyProduction = [
  { name: 'Jan', local: 1200, import: 2300 },
  { name: 'Feb', local: 1300, import: 2100 },
  { name: 'Mar', local: 1100, import: 2400 },
  { name: 'Apr', local: 1400, import: 2200 },
  { name: 'May', local: 1250, import: 2500 },
  { name: 'Jun', local: 1350, import: 2350 },
];

const ProductionDashboard: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-lg font-medium flex items-center">
              <Wheat className="mr-2 h-4 w-4 text-primary" /> Total Procurement
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">8,750 tons</div>
            <p className="text-xs text-muted-foreground">This month</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-lg font-medium flex items-center">
              <ShoppingCart className="mr-2 h-4 w-4 text-primary" /> Active Suppliers
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">24</div>
            <p className="text-xs text-muted-foreground">8 local, 16 international</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-lg font-medium flex items-center">
              <Database className="mr-2 h-4 w-4 text-primary" /> Current Stock
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">4,750 tons</div>
            <p className="text-xs text-muted-foreground">Available for distribution</p>
          </CardContent>
        </Card>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-lg font-medium">Wheat Sources</CardTitle>
            <CardDescription>Local vs Imported</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[200px] flex items-center justify-center">
              <BarChart width={250} height={200} data={wheatSourceData}>
                {/* Bar Chart would be implemented here */}
                <text x={125} y={100} textAnchor="middle" dominantBaseline="middle">
                  65% Imported, 35% Local
                </text>
              </BarChart>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-lg font-medium flex items-center">
              <ShieldCheck className="mr-2 h-4 w-4" /> Quality Control
            </CardTitle>
            <CardDescription>Latest quality metrics</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[200px] flex items-center justify-center">
              <BarChart width={250} height={200} data={qualityData}>
                {/* Bar Chart would be implemented here */}
                <text x={125} y={100} textAnchor="middle" dominantBaseline="middle">
                  Quality Metrics
                </text>
              </BarChart>
            </div>
          </CardContent>
        </Card>
      </div>
      
      <Tabs defaultValue="suppliers">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="suppliers">Supplier Management</TabsTrigger>
          <TabsTrigger value="inventory">Stock Overview</TabsTrigger>
          <TabsTrigger value="trends">Production Trends</TabsTrigger>
        </TabsList>
        <TabsContent value="suppliers">
          <Card>
            <CardHeader>
              <CardTitle>Suppliers</CardTitle>
              <CardDescription>Wheat sources and supplier details</CardDescription>
            </CardHeader>
            <CardContent>
              <table className="w-full border-collapse">
                <thead>
                  <tr className="text-left border-b">
                    <th className="pb-2 font-medium">ID</th>
                    <th className="pb-2 font-medium">Supplier</th>
                    <th className="pb-2 font-medium">Type</th>
                    <th className="pb-2 font-medium">Rating</th>
                    <th className="pb-2 font-medium">Last Delivery</th>
                    <th className="pb-2 font-medium">Volume (tons)</th>
                  </tr>
                </thead>
                <tbody>
                  {supplierData.map((supplier) => (
                    <tr key={supplier.id} className="border-b">
                      <td className="py-3">{supplier.id}</td>
                      <td className="py-3">{supplier.name}</td>
                      <td className="py-3">
                        <span className={`px-2 py-1 text-xs rounded-md ${
                          supplier.type === 'Local' 
                            ? 'bg-green-100 text-green-800' 
                            : 'bg-blue-100 text-blue-800'
                        }`}>
                          {supplier.type}
                        </span>
                      </td>
                      <td className="py-3">{supplier.rating}</td>
                      <td className="py-3">{supplier.lastDelivery}</td>
                      <td className="py-3">{supplier.volume}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="inventory">
          <Card>
            <CardHeader>
              <CardTitle>Current Inventory</CardTitle>
              <CardDescription>Available wheat stock details</CardDescription>
            </CardHeader>
            <CardContent>
              <table className="w-full border-collapse">
                <thead>
                  <tr className="text-left border-b">
                    <th className="pb-2 font-medium">ID</th>
                    <th className="pb-2 font-medium">Wheat Type</th>
                    <th className="pb-2 font-medium">Source</th>
                    <th className="pb-2 font-medium">Quantity (tons)</th>
                    <th className="pb-2 font-medium">Quality</th>
                    <th className="pb-2 font-medium">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {inventoryData.map((item) => (
                    <tr key={item.id} className="border-b">
                      <td className="py-3">{item.id}</td>
                      <td className="py-3">{item.type}</td>
                      <td className="py-3">
                        <span className={`px-2 py-1 text-xs rounded-md ${
                          item.source === 'Local' 
                            ? 'bg-green-100 text-green-800' 
                            : 'bg-blue-100 text-blue-800'
                        }`}>
                          {item.source}
                        </span>
                      </td>
                      <td className="py-3">{item.quantity}</td>
                      <td className="py-3">{item.quality}</td>
                      <td className="py-3">
                        <div className="flex space-x-2">
                          <button className="px-2 py-1 text-xs bg-primary text-primary-foreground rounded-md">
                            Allocate
                          </button>
                          <button className="px-2 py-1 text-xs bg-secondary text-secondary-foreground rounded-md">
                            Details
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="trends">
          <Card>
            <CardHeader>
              <CardTitle>Production Trends</CardTitle>
              <CardDescription>Monthly procurement by source</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-[300px] flex items-center justify-center">
                <LineChart width={600} height={300} data={monthlyProduction}>
                  {/* Line Chart would be implemented here */}
                  <text x={300} y={150} textAnchor="middle" dominantBaseline="middle">
                    Monthly Production Trend (tons)
                  </text>
                </LineChart>
              </div>
              
              <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-medium">Monthly Growth</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold text-green-600">+5.2%</div>
                    <p className="text-xs text-muted-foreground">Compared to last month</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-medium">Forecast</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">9,200 tons</div>
                    <p className="text-xs text-muted-foreground">Projected for next month</p>
                  </CardContent>
                </Card>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default ProductionDashboard;
