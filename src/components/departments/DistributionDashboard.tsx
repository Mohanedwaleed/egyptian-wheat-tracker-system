
import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { AreaChart, PieChart, LineChart } from 'recharts';
import { ShoppingCart, Box, Calendar, Clock, AlertTriangle } from 'lucide-react';

const distributionData = [
  { name: 'Silo Companies', value: 65, fill: '#E3CA72' },
  { name: 'Bakery Companies', value: 25, fill: '#6B8E23' },
  { name: 'Milling Companies', value: 10, fill: '#5A3921' },
];

const demandData = [
  { name: 'Jan', value: 3200 },
  { name: 'Feb', value: 4100 },
  { name: 'Mar', value: 3800 },
  { name: 'Apr', value: 4500 },
  { name: 'May', value: 4200 },
  { name: 'Jun', value: 4800 },
];

const supplierData = [
  { id: 'SUP-001', name: 'Alexandria Port Storage', type: 'Production', available: 1250, allocated: 950 },
  { id: 'SUP-002', name: 'Cairo Central Storage', type: 'Production', available: 850, allocated: 800 },
  { id: 'SUP-003', name: 'Import Terminal A', type: 'Import', available: 2200, allocated: 1500 },
  { id: 'SUP-004', name: 'Local Farmers Cooperative', type: 'Local', available: 450, allocated: 400 },
];

const pendingRequests = [
  { id: 'REQ-1001', facility: 'Central Silo Alexandria', priority: 'High', quantity: 300, requested: '2023-06-10' },
  { id: 'REQ-1002', facility: 'Delta Bakeries', priority: 'Medium', quantity: 120, requested: '2023-06-11' },
  { id: 'REQ-1003', facility: 'Upper Egypt Mills', priority: 'Low', quantity: 200, requested: '2023-06-12' },
  { id: 'REQ-1004', facility: 'Cairo South Silo', priority: 'High', quantity: 250, requested: '2023-06-12' },
];

const DistributionDashboard: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-lg font-medium flex items-center">
              <ShoppingCart className="mr-2 h-4 w-4 text-primary" /> Distributed This Week
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">2,450 tons</div>
            <p className="text-xs text-muted-foreground">+15% from previous week</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-lg font-medium flex items-center">
              <Box className="mr-2 h-4 w-4 text-primary" /> Available Stock
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">4,750 tons</div>
            <p className="text-xs text-muted-foreground">-8% from previous week</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-lg font-medium flex items-center">
              <AlertTriangle className="mr-2 h-4 w-4 text-primary" /> Urgent Requests
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">4</div>
            <p className="text-xs text-muted-foreground">2 pending allocation</p>
          </CardContent>
        </Card>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-lg font-medium">Wheat Allocation</CardTitle>
            <CardDescription>Distribution by company type</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[200px] flex items-center justify-center">
              <PieChart width={200} height={200} data={distributionData}>
                {/* Pie Chart would be implemented here */}
                <text x={100} y={100} textAnchor="middle" dominantBaseline="middle">
                  Distribution Share
                </text>
              </PieChart>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-lg font-medium">Monthly Demand Trend</CardTitle>
            <CardDescription>Six-month request pattern</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[200px] flex items-center justify-center">
              <AreaChart width={300} height={200} data={demandData}>
                {/* Area Chart would be implemented here */}
                <text x={150} y={100} textAnchor="middle" dominantBaseline="middle">
                  Demand Trend (tons)
                </text>
              </AreaChart>
            </div>
          </CardContent>
        </Card>
      </div>
      
      <Tabs defaultValue="supply">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="supply">Supply Chain</TabsTrigger>
          <TabsTrigger value="demand">Demand Tracking</TabsTrigger>
          <TabsTrigger value="scheduling">Delivery Scheduling</TabsTrigger>
        </TabsList>
        <TabsContent value="supply">
          <Card>
            <CardHeader>
              <CardTitle>Supply Sources</CardTitle>
              <CardDescription>Available wheat stocks from production sector</CardDescription>
            </CardHeader>
            <CardContent>
              <table className="w-full border-collapse">
                <thead>
                  <tr className="text-left border-b">
                    <th className="pb-2 font-medium">ID</th>
                    <th className="pb-2 font-medium">Source</th>
                    <th className="pb-2 font-medium">Type</th>
                    <th className="pb-2 font-medium">Available (tons)</th>
                    <th className="pb-2 font-medium">Allocated (tons)</th>
                    <th className="pb-2 font-medium">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {supplierData.map((supplier) => (
                    <tr key={supplier.id} className="border-b">
                      <td className="py-3">{supplier.id}</td>
                      <td className="py-3">{supplier.name}</td>
                      <td className="py-3">{supplier.type}</td>
                      <td className="py-3">{supplier.available}</td>
                      <td className="py-3">{supplier.allocated}</td>
                      <td className="py-3">
                        <span className={`px-2 py-1 text-xs rounded-md ${
                          (supplier.available - supplier.allocated) / supplier.available < 0.1
                            ? 'bg-red-100 text-red-800'
                            : (supplier.available - supplier.allocated) / supplier.available < 0.3
                            ? 'bg-yellow-100 text-yellow-800'
                            : 'bg-green-100 text-green-800'
                        }`}>
                          {(supplier.available - supplier.allocated) / supplier.available < 0.1
                            ? 'Critical'
                            : (supplier.available - supplier.allocated) / supplier.available < 0.3
                            ? 'Limited'
                            : 'Good'}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="demand">
          <Card>
            <CardHeader>
              <CardTitle>Pending Requests</CardTitle>
              <CardDescription>Incoming requests from facilities</CardDescription>
            </CardHeader>
            <CardContent>
              <table className="w-full border-collapse">
                <thead>
                  <tr className="text-left border-b">
                    <th className="pb-2 font-medium">Request ID</th>
                    <th className="pb-2 font-medium">Facility</th>
                    <th className="pb-2 font-medium">Priority</th>
                    <th className="pb-2 font-medium">Quantity (tons)</th>
                    <th className="pb-2 font-medium">Requested Date</th>
                    <th className="pb-2 font-medium">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {pendingRequests.map((request) => (
                    <tr key={request.id} className="border-b">
                      <td className="py-3">{request.id}</td>
                      <td className="py-3">{request.facility}</td>
                      <td className="py-3">
                        <span className={`px-2 py-1 text-xs rounded-md ${
                          request.priority === 'High'
                            ? 'bg-red-100 text-red-800'
                            : request.priority === 'Medium'
                            ? 'bg-yellow-100 text-yellow-800'
                            : 'bg-green-100 text-green-800'
                        }`}>
                          {request.priority}
                        </span>
                      </td>
                      <td className="py-3">{request.quantity}</td>
                      <td className="py-3">{request.requested}</td>
                      <td className="py-3">
                        <div className="flex space-x-2">
                          <button className="px-2 py-1 text-xs bg-primary text-primary-foreground rounded-md">
                            Approve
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
        <TabsContent value="scheduling">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Calendar className="mr-2 h-4 w-4" /> Delivery Schedule
              </CardTitle>
              <CardDescription>Upcoming wheat deliveries</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h3 className="font-medium mb-4">Today's Deliveries</h3>
                  <div className="space-y-4">
                    <div className="bg-secondary/10 p-3 rounded-md">
                      <div className="flex justify-between">
                        <div>
                          <p className="font-medium">Alexandria Silo Co.</p>
                          <p className="text-sm text-muted-foreground">250 tons</p>
                        </div>
                        <div className="flex items-center">
                          <Clock className="h-4 w-4 mr-1 text-primary" />
                          <span className="text-sm">14:30</span>
                        </div>
                      </div>
                    </div>
                    <div className="bg-secondary/10 p-3 rounded-md">
                      <div className="flex justify-between">
                        <div>
                          <p className="font-medium">Cairo Mills Ltd.</p>
                          <p className="text-sm text-muted-foreground">180 tons</p>
                        </div>
                        <div className="flex items-center">
                          <Clock className="h-4 w-4 mr-1 text-primary" />
                          <span className="text-sm">16:00</span>
                        </div>
                      </div>
                    </div>
                    <div className="bg-secondary/10 p-3 rounded-md">
                      <div className="flex justify-between">
                        <div>
                          <p className="font-medium">Delta Bakeries</p>
                          <p className="text-sm text-muted-foreground">120 tons</p>
                        </div>
                        <div className="flex items-center">
                          <Clock className="h-4 w-4 mr-1 text-primary" />
                          <span className="text-sm">17:45</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div>
                  <h3 className="font-medium mb-4">Weekly Schedule</h3>
                  <LineChart width={300} height={200} data={[]}>
                    {/* Line Chart would be implemented here */}
                    <text x={150} y={100} textAnchor="middle" dominantBaseline="middle">
                      Weekly Delivery Schedule
                    </text>
                  </LineChart>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default DistributionDashboard;
