
import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { BarChart, LineChart, MapPin } from 'recharts';
import { MapPin as MapIcon, Truck, Clock, ShieldCheck } from 'lucide-react';

const activeShipments = [
  { id: 'SH-1001', origin: 'Alexandria Port', destination: 'Cairo Silos', status: 'In Transit', departureWeight: 28.5, eta: '2 hours' },
  { id: 'SH-1002', origin: 'Delta Mills', destination: 'Giza Bakeries', status: 'Loading', departureWeight: 12.2, eta: '4 hours' },
  { id: 'SH-1003', origin: 'Upper Egypt Silos', destination: 'Assiut Mills', status: 'Delivered', departureWeight: 18.7, eta: 'Arrived' },
  { id: 'SH-1004', origin: 'Cairo Production', destination: 'Alexandria Silos', status: 'In Transit', departureWeight: 22.3, eta: '5 hours' },
];

const weightDiscrepancies = [
  { id: 'SH-0998', departure: 25.0, arrival: 24.8, difference: -0.2, status: 'Within Tolerance' },
  { id: 'SH-0999', departure: 18.5, arrival: 18.4, difference: -0.1, status: 'Within Tolerance' },
  { id: 'SH-1000', departure: 30.0, arrival: 29.2, difference: -0.8, status: 'Investigate' },
  { id: 'SH-1001', departure: 28.5, arrival: null, difference: null, status: 'In Transit' },
];

const monthlyData = [
  { name: 'Week 1', onTime: 42, delayed: 3 },
  { name: 'Week 2', onTime: 38, delayed: 5 },
  { name: 'Week 3', onTime: 45, delayed: 2 },
  { name: 'Week 4', onTime: 40, delayed: 4 },
];

const TransportationDashboard: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-lg font-medium flex items-center">
              <Truck className="mr-2 h-4 w-4 text-primary" /> Active Shipments
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">12</div>
            <p className="text-xs text-muted-foreground">4 loading, 6 in transit, 2 arriving</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-lg font-medium flex items-center">
              <ShieldCheck className="mr-2 h-4 w-4 text-primary" /> Weight Accuracy
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">99.2%</div>
            <p className="text-xs text-muted-foreground">+0.3% from last week</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-lg font-medium flex items-center">
              <Clock className="mr-2 h-4 w-4 text-primary" /> On-Time Delivery
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">92%</div>
            <p className="text-xs text-muted-foreground">-2% from last week</p>
          </CardContent>
        </Card>
      </div>
      
      <Tabs defaultValue="shipments">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="shipments">Shipment Tracking</TabsTrigger>
          <TabsTrigger value="weights">Weight Verification</TabsTrigger>
          <TabsTrigger value="routes">Route Management</TabsTrigger>
        </TabsList>
        <TabsContent value="shipments">
          <Card>
            <CardHeader>
              <CardTitle>Active Shipments</CardTitle>
              <CardDescription>Real-time tracking of wheat shipments</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <table className="w-full border-collapse">
                  <thead>
                    <tr className="text-left border-b">
                      <th className="pb-2 font-medium">ID</th>
                      <th className="pb-2 font-medium">Origin</th>
                      <th className="pb-2 font-medium">Destination</th>
                      <th className="pb-2 font-medium">Status</th>
                      <th className="pb-2 font-medium">Weight (tons)</th>
                      <th className="pb-2 font-medium">ETA</th>
                    </tr>
                  </thead>
                  <tbody>
                    {activeShipments.map((shipment) => (
                      <tr key={shipment.id} className="border-b">
                        <td className="py-3">{shipment.id}</td>
                        <td className="py-3">{shipment.origin}</td>
                        <td className="py-3">{shipment.destination}</td>
                        <td className="py-3">
                          <span className={`px-2 py-1 text-xs rounded-md ${
                            shipment.status === 'In Transit' 
                              ? 'bg-blue-100 text-blue-800' 
                              : shipment.status === 'Loading' 
                                ? 'bg-yellow-100 text-yellow-800' 
                                : 'bg-green-100 text-green-800'
                          }`}>
                            {shipment.status}
                          </span>
                        </td>
                        <td className="py-3">{shipment.departureWeight}</td>
                        <td className="py-3">{shipment.eta}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="weights">
          <Card>
            <CardHeader>
              <CardTitle>Weight Verification</CardTitle>
              <CardDescription>Comparing departure vs arrival weights</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <table className="w-full border-collapse">
                  <thead>
                    <tr className="text-left border-b">
                      <th className="pb-2 font-medium">Shipment ID</th>
                      <th className="pb-2 font-medium">Departure Weight (tons)</th>
                      <th className="pb-2 font-medium">Arrival Weight (tons)</th>
                      <th className="pb-2 font-medium">Difference</th>
                      <th className="pb-2 font-medium">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {weightDiscrepancies.map((item) => (
                      <tr key={item.id} className="border-b">
                        <td className="py-3">{item.id}</td>
                        <td className="py-3">{item.departure}</td>
                        <td className="py-3">{item.arrival !== null ? item.arrival : 'Pending'}</td>
                        <td className="py-3">
                          {item.difference !== null ? (
                            <span className={item.difference < -0.5 ? 'text-red-600' : 'text-green-600'}>
                              {item.difference.toFixed(1)}
                            </span>
                          ) : 'Pending'}
                        </td>
                        <td className="py-3">
                          <span className={`px-2 py-1 text-xs rounded-md ${
                            item.status === 'Investigate' 
                              ? 'bg-red-100 text-red-800' 
                              : item.status === 'In Transit' 
                                ? 'bg-blue-100 text-blue-800' 
                                : 'bg-green-100 text-green-800'
                          }`}>
                            {item.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              
              <div className="mt-8 h-[200px] flex items-center justify-center">
                <BarChart width={500} height={200} data={[]}>
                  {/* Bar Chart would be implemented here */}
                  <text x={250} y={100} textAnchor="middle" dominantBaseline="middle">
                    Weight Discrepancy Trends
                  </text>
                </BarChart>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="routes">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <MapIcon className="mr-2 h-4 w-4" /> Route Management
              </CardTitle>
              <CardDescription>Optimize transportation routes</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-[300px] bg-slate-100 rounded-md flex items-center justify-center">
                <div className="text-center text-muted-foreground">
                  <MapIcon className="h-10 w-10 mx-auto mb-2 text-muted-foreground/50" />
                  <p>Interactive map would be displayed here</p>
                </div>
              </div>
              
              <div className="mt-8">
                <h3 className="text-lg font-medium mb-4">Delivery Performance</h3>
                <LineChart width={600} height={200} data={monthlyData}>
                  {/* Line Chart would be implemented here */}
                  <text x={300} y={100} textAnchor="middle" dominantBaseline="middle">
                    On-Time vs Delayed Deliveries
                  </text>
                </LineChart>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default TransportationDashboard;
