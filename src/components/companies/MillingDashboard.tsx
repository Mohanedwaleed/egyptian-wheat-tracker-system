
import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { BarChart, AreaChart, LineChart } from 'recharts';
import { Factory, Wheat, ShoppingCart, ShieldCheck } from 'lucide-react';

const productionData = [
  { date: '2023-06-01', input: 120, output: 114 },
  { date: '2023-06-02', input: 150, output: 142 },
  { date: '2023-06-03', input: 130, output: 123 },
  { date: '2023-06-04', input: 110, output: 104 },
  { date: '2023-06-05', input: 140, output: 133 },
  { date: '2023-06-06', input: 160, output: 152 },
  { date: '2023-06-07', input: 130, output: 123 },
];

const wheatInventory = [
  { id: 'WH-001', type: 'Hard Red Wheat', quantity: 280, arrival: '2023-06-01', quality: 'Grade A' },
  { id: 'WH-002', type: 'Soft White Wheat', quantity: 350, arrival: '2023-06-05', quality: 'Grade A' },
  { id: 'WH-003', type: 'Durum Wheat', quantity: 180, arrival: '2023-06-08', quality: 'Grade B+' },
];

const flourDistribution = [
  { id: 'FD-001', recipient: 'Cairo Bakeries', quantity: 25, type: 'All-Purpose', status: 'Delivered', date: '2023-06-09' },
  { id: 'FD-002', recipient: 'Delta Bread Co.', quantity: 30, type: 'Whole Wheat', status: 'Scheduled', date: '2023-06-12' },
  { id: 'FD-003', recipient: 'Alexandria Pastries', quantity: 15, type: 'Pastry Flour', status: 'In Transit', date: '2023-06-10' },
  { id: 'FD-004', recipient: 'Upper Egypt Bakeries', quantity: 20, type: 'All-Purpose', status: 'Processing', date: '2023-06-11' },
];

const qualityMetrics = [
  { name: 'Protein Content', value: 12.5, target: 12.0, unit: '%' },
  { name: 'Moisture', value: 13.8, target: 14.0, unit: '%' },
  { name: 'Ash Content', value: 0.52, target: 0.55, unit: '%' },
  { name: 'Falling Number', value: 320, target: 300, unit: '' },
];

const MillingDashboard: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-lg font-medium flex items-center">
              <Factory className="mr-2 h-4 w-4 text-primary" /> Milling Rate
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">135 tons/day</div>
            <p className="text-xs text-muted-foreground">95% efficiency</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-lg font-medium flex items-center">
              <Wheat className="mr-2 h-4 w-4 text-primary" /> Wheat Inventory
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">810 tons</div>
            <p className="text-xs text-muted-foreground">6 days supply remaining</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-lg font-medium flex items-center">
              <ShoppingCart className="mr-2 h-4 w-4 text-primary" /> Flour Distributed
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">95 tons</div>
            <p className="text-xs text-muted-foreground">Today's shipments</p>
          </CardContent>
        </Card>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-lg font-medium">Wheat Processing</CardTitle>
            <CardDescription>Input vs Output (tons)</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[200px] flex items-center justify-center">
              <AreaChart width={250} height={200} data={productionData}>
                {/* Area Chart would be implemented here */}
                <text x={125} y={100} textAnchor="middle" dominantBaseline="middle">
                  Processing Efficiency Chart
                </text>
              </AreaChart>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-lg font-medium flex items-center">
              <ShieldCheck className="mr-2 h-4 w-4" /> Quality Control
            </CardTitle>
            <CardDescription>Flour quality metrics</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[200px] flex items-center justify-center">
              <BarChart width={250} height={200} data={qualityMetrics}>
                {/* Bar Chart would be implemented here */}
                <text x={125} y={100} textAnchor="middle" dominantBaseline="middle">
                  Quality Metrics vs Targets
                </text>
              </BarChart>
            </div>
          </CardContent>
        </Card>
      </div>
      
      <Tabs defaultValue="production">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="production">Production Monitoring</TabsTrigger>
          <TabsTrigger value="supply">Supply Requests</TabsTrigger>
          <TabsTrigger value="distribution">Distribution Control</TabsTrigger>
        </TabsList>
        <TabsContent value="production">
          <Card>
            <CardHeader>
              <CardTitle>Milling Operations</CardTitle>
              <CardDescription>Wheat-to-flour production monitoring</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                  <Card className="bg-muted/50">
                    <CardHeader className="pb-2">
                      <CardTitle className="text-sm font-medium">Grinding Efficiency</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="text-xl font-bold">94.8%</div>
                      <div className="text-xs text-muted-foreground">+0.3% vs target</div>
                      <div className="mt-2 h-2 bg-secondary/20 rounded-full overflow-hidden">
                        <div className="bg-primary h-2 rounded-full" style={{ width: '94.8%' }}></div>
                      </div>
                    </CardContent>
                  </Card>
                  
                  <Card className="bg-muted/50">
                    <CardHeader className="pb-2">
                      <CardTitle className="text-sm font-medium">Extraction Rate</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="text-xl font-bold">78.2%</div>
                      <div className="text-xs text-muted-foreground">-0.8% vs target</div>
                      <div className="mt-2 h-2 bg-secondary/20 rounded-full overflow-hidden">
                        <div className="bg-primary h-2 rounded-full" style={{ width: '78.2%' }}></div>
                      </div>
                    </CardContent>
                  </Card>
                  
                  <Card className="bg-muted/50">
                    <CardHeader className="pb-2">
                      <CardTitle className="text-sm font-medium">Energy Efficiency</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="text-xl font-bold">96.5%</div>
                      <div className="text-xs text-muted-foreground">+1.5% vs target</div>
                      <div className="mt-2 h-2 bg-secondary/20 rounded-full overflow-hidden">
                        <div className="bg-primary h-2 rounded-full" style={{ width: '96.5%' }}></div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
                
                <h3 className="font-medium text-lg mb-2">Quality Metrics</h3>
                <div className="space-y-4">
                  {qualityMetrics.map((metric, index) => (
                    <div key={index} className="bg-secondary/10 p-3 rounded-md">
                      <div className="flex justify-between items-center">
                        <span>{metric.name}</span>
                        <span className="font-medium">
                          {metric.value} {metric.unit} 
                          <span className="text-xs ml-2 text-muted-foreground">
                            (Target: {metric.target} {metric.unit})
                          </span>
                        </span>
                      </div>
                      <div className="mt-2 h-2 bg-secondary/20 rounded-full overflow-hidden">
                        <div 
                          className={`h-2 rounded-full ${
                            Math.abs(metric.value - metric.target) / metric.target <= 0.03 
                              ? 'bg-green-500' 
                              : Math.abs(metric.value - metric.target) / metric.target <= 0.08 
                                ? 'bg-primary' 
                                : 'bg-yellow-500'
                          }`} 
                          style={{ width: `${(metric.value / (metric.target * 1.2)) * 100}%` }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="supply">
          <Card>
            <CardHeader>
              <CardTitle>Wheat Supply</CardTitle>
              <CardDescription>Request raw wheat from silo companies</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <h3 className="font-medium mb-2">Current Wheat Inventory</h3>
                <table className="w-full border-collapse">
                  <thead>
                    <tr className="text-left border-b">
                      <th className="pb-2 font-medium">ID</th>
                      <th className="pb-2 font-medium">Type</th>
                      <th className="pb-2 font-medium">Quantity (tons)</th>
                      <th className="pb-2 font-medium">Arrival Date</th>
                      <th className="pb-2 font-medium">Quality</th>
                    </tr>
                  </thead>
                  <tbody>
                    {wheatInventory.map((item) => (
                      <tr key={item.id} className="border-b">
                        <td className="py-3">{item.id}</td>
                        <td className="py-3">{item.type}</td>
                        <td className="py-3">{item.quantity}</td>
                        <td className="py-3">{item.arrival}</td>
                        <td className="py-3">
                          <span className={`px-2 py-1 text-xs rounded-md ${
                            item.quality === 'Grade A' 
                              ? 'bg-green-100 text-green-800' 
                              : item.quality === 'Grade B+'
                              ? 'bg-blue-100 text-blue-800'
                              : 'bg-yellow-100 text-yellow-800'
                          }`}>
                            {item.quality}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                
                <div className="mt-8">
                  <h3 className="font-medium mb-4">Consumption Forecast</h3>
                  <LineChart width={600} height={200} data={[]}>
                    {/* Line Chart would be implemented here */}
                    <text x={300} y={100} textAnchor="middle" dominantBaseline="middle">
                      14-Day Consumption Forecast
                    </text>
                  </LineChart>
                </div>
                
                <div className="mt-8 bg-secondary/10 p-4 rounded-md">
                  <h3 className="font-medium mb-4">New Supply Request</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="block text-sm font-medium">Wheat Type</label>
                      <select className="w-full p-2 border border-input rounded-md bg-background">
                        <option>Hard Red Wheat</option>
                        <option>Soft White Wheat</option>
                        <option>Durum Wheat</option>
                        <option>Mixed Wheat</option>
                      </select>
                    </div>
                    <div className="space-y-2">
                      <label className="block text-sm font-medium">Quantity (tons)</label>
                      <input
                        type="number"
                        className="w-full p-2 border border-input rounded-md bg-background"
                        placeholder="Enter amount"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="block text-sm font-medium">Silo Location</label>
                      <select className="w-full p-2 border border-input rounded-md bg-background">
                        <option>Alexandria Silos</option>
                        <option>Cairo Central Silos</option>
                        <option>Delta Storage</option>
                        <option>Upper Egypt Silos</option>
                      </select>
                    </div>
                    <div className="space-y-2">
                      <label className="block text-sm font-medium">Required By</label>
                      <input
                        type="date"
                        className="w-full p-2 border border-input rounded-md bg-background"
                      />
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
        <TabsContent value="distribution">
          <Card>
            <CardHeader>
              <CardTitle>Flour Distribution</CardTitle>
              <CardDescription>Manage flour shipments to bakery companies</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <h3 className="font-medium mb-2">Current Orders</h3>
                <table className="w-full border-collapse">
                  <thead>
                    <tr className="text-left border-b">
                      <th className="pb-2 font-medium">ID</th>
                      <th className="pb-2 font-medium">Recipient</th>
                      <th className="pb-2 font-medium">Quantity (tons)</th>
                      <th className="pb-2 font-medium">Flour Type</th>
                      <th className="pb-2 font-medium">Status</th>
                      <th className="pb-2 font-medium">Date</th>
                    </tr>
                  </thead>
                  <tbody>
                    {flourDistribution.map((item) => (
                      <tr key={item.id} className="border-b">
                        <td className="py-3">{item.id}</td>
                        <td className="py-3">{item.recipient}</td>
                        <td className="py-3">{item.quantity}</td>
                        <td className="py-3">{item.type}</td>
                        <td className="py-3">
                          <span className={`px-2 py-1 text-xs rounded-md ${
                            item.status === 'Delivered' 
                              ? 'bg-green-100 text-green-800' 
                              : item.status === 'In Transit'
                              ? 'bg-blue-100 text-blue-800'
                              : item.status === 'Scheduled'
                              ? 'bg-yellow-100 text-yellow-800'
                              : 'bg-orange-100 text-orange-800'
                          }`}>
                            {item.status}
                          </span>
                        </td>
                        <td className="py-3">{item.date}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h3 className="font-medium mb-4">Production Output (Flour Types)</h3>
                    <div className="space-y-4">
                      <div className="bg-secondary/10 p-3 rounded-md">
                        <div className="flex justify-between items-center">
                          <span>All-Purpose Flour</span>
                          <span className="font-medium">68 tons</span>
                        </div>
                        <div className="mt-2 h-2 bg-secondary/20 rounded-full overflow-hidden">
                          <div className="bg-primary h-2 rounded-full" style={{ width: '65%' }}></div>
                        </div>
                      </div>
                      <div className="bg-secondary/10 p-3 rounded-md">
                        <div className="flex justify-between items-center">
                          <span>Whole Wheat Flour</span>
                          <span className="font-medium">42 tons</span>
                        </div>
                        <div className="mt-2 h-2 bg-secondary/20 rounded-full overflow-hidden">
                          <div className="bg-primary h-2 rounded-full" style={{ width: '40%' }}></div>
                        </div>
                      </div>
                      <div className="bg-secondary/10 p-3 rounded-md">
                        <div className="flex justify-between items-center">
                          <span>Pastry Flour</span>
                          <span className="font-medium">18 tons</span>
                        </div>
                        <div className="mt-2 h-2 bg-secondary/20 rounded-full overflow-hidden">
                          <div className="bg-primary h-2 rounded-full" style={{ width: '18%' }}></div>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div>
                    <h3 className="font-medium mb-4">Distribution by Region</h3>
                    <div className="bg-secondary/10 h-[200px] rounded-md flex items-center justify-center">
                      <div className="text-center">
                        Distribution map would be displayed here
                      </div>
                    </div>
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

export default MillingDashboard;
