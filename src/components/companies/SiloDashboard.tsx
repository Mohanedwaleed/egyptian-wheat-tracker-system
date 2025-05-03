
import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { BarChart, LineChart } from 'recharts';
import { Building, Wheat, ShieldCheck, Database } from 'lucide-react';

const storageData = [
  { name: 'Silo A', capacity: 2000, current: 1650 },
  { name: 'Silo B', capacity: 1500, current: 1200 },
  { name: 'Silo C', capacity: 2500, current: 2100 },
];

const qualityData = [
  { date: '2023-06-01', moisture: 13.2, temperature: 22 },
  { date: '2023-06-02', moisture: 13.4, temperature: 23 },
  { date: '2023-06-03', moisture: 13.5, temperature: 22 },
  { date: '2023-06-04', moisture: 13.3, temperature: 21 },
  { date: '2023-06-05', moisture: 13.2, temperature: 21 },
  { date: '2023-06-06', moisture: 13.4, temperature: 22 },
  { date: '2023-06-07', moisture: 13.6, temperature: 23 },
];

const recentShipments = [
  { id: 'IN-1001', type: 'Incoming', source: 'Production Dept', quantity: 350, date: '2023-06-10', status: 'Received' },
  { id: 'OUT-1002', type: 'Outgoing', destination: 'Cairo Mills', quantity: 200, date: '2023-06-09', status: 'Delivered' },
  { id: 'IN-1003', type: 'Incoming', source: 'Alexandria Port', quantity: 450, date: '2023-06-08', status: 'Received' },
  { id: 'OUT-1004', type: 'Outgoing', destination: 'Giza Bakeries', quantity: 180, date: '2023-06-07', status: 'Delivered' },
];

const SiloDashboard: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-lg font-medium flex items-center">
              <Building className="mr-2 h-4 w-4 text-primary" /> Storage Capacity
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">82%</div>
            <p className="text-xs text-muted-foreground">4,950 of 6,000 tons</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-lg font-medium flex items-center">
              <Wheat className="mr-2 h-4 w-4 text-primary" /> Incoming Wheat
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">800 tons</div>
            <p className="text-xs text-muted-foreground">Expected this week</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-lg font-medium flex items-center">
              <ShieldCheck className="mr-2 h-4 w-4 text-primary" /> Quality Score
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">93%</div>
            <p className="text-xs text-muted-foreground">Above standard</p>
          </CardContent>
        </Card>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-lg font-medium">Storage Overview</CardTitle>
            <CardDescription>Current storage levels by silo</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[200px] flex items-center justify-center">
              <BarChart width={250} height={200} data={storageData}>
                {/* Bar Chart would be implemented here */}
                <text x={125} y={100} textAnchor="middle" dominantBaseline="middle">
                  Storage Capacity Chart
                </text>
              </BarChart>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-lg font-medium">Quality Monitoring</CardTitle>
            <CardDescription>Temperature and moisture levels</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[200px] flex items-center justify-center">
              <LineChart width={250} height={200} data={qualityData}>
                {/* Line Chart would be implemented here */}
                <text x={125} y={100} textAnchor="middle" dominantBaseline="middle">
                  Quality Metrics Trend
                </text>
              </LineChart>
            </div>
          </CardContent>
        </Card>
      </div>
      
      <Tabs defaultValue="shipments">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="shipments">Incoming & Outgoing</TabsTrigger>
          <TabsTrigger value="quality">Quality Control</TabsTrigger>
          <TabsTrigger value="requests">Supply Requests</TabsTrigger>
        </TabsList>
        <TabsContent value="shipments">
          <Card>
            <CardHeader>
              <CardTitle>Wheat Movement</CardTitle>
              <CardDescription>Recent incoming and outgoing shipments</CardDescription>
            </CardHeader>
            <CardContent>
              <table className="w-full border-collapse">
                <thead>
                  <tr className="text-left border-b">
                    <th className="pb-2 font-medium">ID</th>
                    <th className="pb-2 font-medium">Type</th>
                    <th className="pb-2 font-medium">Source/Destination</th>
                    <th className="pb-2 font-medium">Quantity (tons)</th>
                    <th className="pb-2 font-medium">Date</th>
                    <th className="pb-2 font-medium">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {recentShipments.map((shipment) => (
                    <tr key={shipment.id} className="border-b">
                      <td className="py-3">{shipment.id}</td>
                      <td className="py-3">
                        <span className={`px-2 py-1 text-xs rounded-md ${
                          shipment.type === 'Incoming' 
                            ? 'bg-green-100 text-green-800' 
                            : 'bg-blue-100 text-blue-800'
                        }`}>
                          {shipment.type}
                        </span>
                      </td>
                      <td className="py-3">{shipment.source || shipment.destination}</td>
                      <td className="py-3">{shipment.quantity}</td>
                      <td className="py-3">{shipment.date}</td>
                      <td className="py-3">{shipment.status}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="quality">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <ShieldCheck className="mr-2 h-4 w-4" /> Quality Control
              </CardTitle>
              <CardDescription>Wheat condition monitoring</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h3 className="font-medium mb-4">Current Readings</h3>
                  <div className="space-y-4">
                    <div className="bg-secondary/10 p-3 rounded-md">
                      <div className="flex justify-between items-center">
                        <span>Temperature (Silo A)</span>
                        <span className="font-medium">21.5°C</span>
                      </div>
                      <div className="mt-2 h-2 bg-secondary/20 rounded-full overflow-hidden">
                        <div className="bg-primary h-2 rounded-full" style={{ width: '65%' }}></div>
                      </div>
                    </div>
                    <div className="bg-secondary/10 p-3 rounded-md">
                      <div className="flex justify-between items-center">
                        <span>Moisture (Silo A)</span>
                        <span className="font-medium">13.2%</span>
                      </div>
                      <div className="mt-2 h-2 bg-secondary/20 rounded-full overflow-hidden">
                        <div className="bg-primary h-2 rounded-full" style={{ width: '55%' }}></div>
                      </div>
                    </div>
                    <div className="bg-secondary/10 p-3 rounded-md">
                      <div className="flex justify-between items-center">
                        <span>Oxygen Level (Silo B)</span>
                        <span className="font-medium">19.8%</span>
                      </div>
                      <div className="mt-2 h-2 bg-secondary/20 rounded-full overflow-hidden">
                        <div className="bg-primary h-2 rounded-full" style={{ width: '85%' }}></div>
                      </div>
                    </div>
                    <div className="bg-secondary/10 p-3 rounded-md">
                      <div className="flex justify-between items-center">
                        <span>Pest Detection (All Silos)</span>
                        <span className="font-medium text-green-600">None Detected</span>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div>
                  <h3 className="font-medium mb-4">Quality History</h3>
                  <LineChart width={300} height={200} data={[]}>
                    {/* Line Chart would be implemented here */}
                    <text x={150} y={100} textAnchor="middle" dominantBaseline="middle">
                      7-Day Quality Trend
                    </text>
                  </LineChart>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="requests">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Database className="mr-2 h-4 w-4" /> Supply Requests
              </CardTitle>
              <CardDescription>Request wheat from distribution department</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <Card>
                    <CardHeader className="pb-2">
                      <CardTitle className="text-sm font-medium">Current Stock</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="text-2xl font-bold">4,950 tons</div>
                      <p className="text-xs text-muted-foreground">82% of capacity</p>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardHeader className="pb-2">
                      <CardTitle className="text-sm font-medium">Monthly Usage</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="text-2xl font-bold">2,200 tons</div>
                      <p className="text-xs text-muted-foreground">Avg. distribution rate</p>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardHeader className="pb-2">
                      <CardTitle className="text-sm font-medium">Pending Requests</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="text-2xl font-bold">1</div>
                      <p className="text-xs text-muted-foreground">Awaiting approval</p>
                    </CardContent>
                  </Card>
                </div>
                
                <div className="bg-secondary/10 p-4 rounded-md">
                  <h3 className="font-medium mb-4">New Supply Request</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="block text-sm font-medium">Quantity (tons)</label>
                      <input
                        type="number"
                        className="w-full p-2 border border-input rounded-md bg-background"
                        placeholder="Enter amount"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="block text-sm font-medium">Priority</label>
                      <select className="w-full p-2 border border-input rounded-md bg-background">
                        <option>Normal</option>
                        <option>High</option>
                        <option>Urgent</option>
                      </select>
                    </div>
                    <div className="space-y-2">
                      <label className="block text-sm font-medium">Required By</label>
                      <input
                        type="date"
                        className="w-full p-2 border border-input rounded-md bg-background"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="block text-sm font-medium">Wheat Type</label>
                      <select className="w-full p-2 border border-input rounded-md bg-background">
                        <option>Hard Red Wheat</option>
                        <option>Soft White Wheat</option>
                        <option>Durum Wheat</option>
                        <option>Mixed Wheat</option>
                      </select>
                    </div>
                  </div>
                  <div className="mt-4">
                    <button className="bg-primary text-primary-foreground px-4 py-2 rounded-md">
                      Submit Request
                    </button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default SiloDashboard;
