
import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { BarChart, PieChart, LineChart } from 'recharts';
import { Store, Wheat, ShoppingCart, ShieldCheck } from 'lucide-react';

const rawMaterialData = [
  { name: 'Wheat Flour', current: 85, target: 100 },
  { name: 'Water', current: 60, target: 100 },
  { name: 'Yeast', current: 75, target: 100 },
  { name: 'Salt', current: 90, target: 100 },
];

const productionData = [
  { date: '2023-06-01', output: 3200 },
  { date: '2023-06-02', output: 3400 },
  { date: '2023-06-03', output: 3300 },
  { date: '2023-06-04', output: 3100 },
  { date: '2023-06-05', output: 3500 },
  { date: '2023-06-06', output: 3600 },
  { date: '2023-06-07', output: 3400 },
];

const qualityData = [
  { metric: 'Weight Accuracy', value: 96 },
  { metric: 'Appearance', value: 92 },
  { metric: 'Texture', value: 94 },
  { metric: 'Taste', value: 95 },
];

const supplyRequests = [
  { id: 'REQ-1001', type: 'Flour', quantity: 12, unit: 'tons', supplier: 'Delta Mills', status: 'Delivered' },
  { id: 'REQ-1002', type: 'Flour', quantity: 10, unit: 'tons', supplier: 'Cairo Mills', status: 'In Transit' },
  { id: 'REQ-1003', type: 'Yeast', quantity: 200, unit: 'kg', supplier: 'Egypt Ingredients', status: 'Processing' },
];

const BakeryDashboard: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-lg font-medium flex items-center">
              <Store className="mr-2 h-4 w-4 text-primary" /> Daily Production
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">3,450 kg</div>
            <p className="text-xs text-muted-foreground">+5% from yesterday</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-lg font-medium flex items-center">
              <Wheat className="mr-2 h-4 w-4 text-primary" /> Flour Inventory
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">18.5 tons</div>
            <p className="text-xs text-muted-foreground">7 days supply remaining</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-lg font-medium flex items-center">
              <ShoppingCart className="mr-2 h-4 w-4 text-primary" /> Orders Fulfilled
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">98%</div>
            <p className="text-xs text-muted-foreground">Today's delivery rate</p>
          </CardContent>
        </Card>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-lg font-medium">Raw Material Supply</CardTitle>
            <CardDescription>Current inventory levels</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[200px] flex items-center justify-center">
              <BarChart width={250} height={200} data={rawMaterialData}>
                {/* Bar Chart would be implemented here */}
                <text x={125} y={100} textAnchor="middle" dominantBaseline="middle">
                  Raw Material Levels
                </text>
              </BarChart>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-lg font-medium">Production Output</CardTitle>
            <CardDescription>Daily baking throughput</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[200px] flex items-center justify-center">
              <LineChart width={250} height={200} data={productionData}>
                {/* Line Chart would be implemented here */}
                <text x={125} y={100} textAnchor="middle" dominantBaseline="middle">
                  7-Day Production Trend
                </text>
              </LineChart>
            </div>
          </CardContent>
        </Card>
      </div>
      
      <Tabs defaultValue="production">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="production">Production Tracking</TabsTrigger>
          <TabsTrigger value="quality">Quality Assurance</TabsTrigger>
          <TabsTrigger value="supply">Supply Chain</TabsTrigger>
        </TabsList>
        <TabsContent value="production">
          <Card>
            <CardHeader>
              <CardTitle>Production Schedule</CardTitle>
              <CardDescription>Today's baking operations</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                  <Card className="bg-muted/50">
                    <CardHeader className="pb-2">
                      <CardTitle className="text-sm font-medium">Morning Shift</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="text-xl font-bold">1,200 kg</div>
                      <div className="text-xs text-muted-foreground">6:00 AM - 2:00 PM</div>
                      <div className="mt-2 h-2 bg-secondary/20 rounded-full overflow-hidden">
                        <div className="bg-primary h-2 rounded-full" style={{ width: '100%' }}></div>
                      </div>
                      <div className="text-xs mt-1 text-right">Completed</div>
                    </CardContent>
                  </Card>
                  
                  <Card className="bg-muted/50">
                    <CardHeader className="pb-2">
                      <CardTitle className="text-sm font-medium">Afternoon Shift</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="text-xl font-bold">1,350 kg</div>
                      <div className="text-xs text-muted-foreground">2:00 PM - 10:00 PM</div>
                      <div className="mt-2 h-2 bg-secondary/20 rounded-full overflow-hidden">
                        <div className="bg-primary h-2 rounded-full" style={{ width: '65%' }}></div>
                      </div>
                      <div className="text-xs mt-1 text-right">In Progress</div>
                    </CardContent>
                  </Card>
                  
                  <Card className="bg-muted/50">
                    <CardHeader className="pb-2">
                      <CardTitle className="text-sm font-medium">Night Shift</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="text-xl font-bold">900 kg</div>
                      <div className="text-xs text-muted-foreground">10:00 PM - 6:00 AM</div>
                      <div className="mt-2 h-2 bg-secondary/20 rounded-full overflow-hidden">
                        <div className="bg-primary h-2 rounded-full" style={{ width: '0%' }}></div>
                      </div>
                      <div className="text-xs mt-1 text-right">Pending</div>
                    </CardContent>
                  </Card>
                </div>
                
                <div className="bg-secondary/10 p-4 rounded-md">
                  <h3 className="font-medium mb-4">Product Breakdown</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <PieChart width={200} height={200} data={[
                        { name: 'Standard Bread', value: 60, fill: '#E3CA72' },
                        { name: 'Buns', value: 20, fill: '#6B8E23' },
                        { name: 'Specialty', value: 20, fill: '#5A3921' },
                      ]}>
                        {/* Pie Chart would be implemented here */}
                        <text x={100} y={100} textAnchor="middle" dominantBaseline="middle">
                          Product Mix
                        </text>
                      </PieChart>
                    </div>
                    <div className="space-y-4">
                      <div className="flex justify-between items-center">
                        <span className="flex items-center">
                          <span className="w-3 h-3 inline-block bg-wheat mr-2 rounded-sm"></span>
                          Standard Bread
                        </span>
                        <span>2,070 kg</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="flex items-center">
                          <span className="w-3 h-3 inline-block bg-olive mr-2 rounded-sm"></span>
                          Buns
                        </span>
                        <span>690 kg</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="flex items-center">
                          <span className="w-3 h-3 inline-block bg-earth mr-2 rounded-sm"></span>
                          Specialty
                        </span>
                        <span>690 kg</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="quality">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <ShieldCheck className="mr-2 h-4 w-4" /> Quality Assurance
              </CardTitle>
              <CardDescription>Ensure baking standards and health regulations</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h3 className="font-medium mb-4">Quality Metrics</h3>
                  <div className="space-y-4">
                    {qualityData.map((item, index) => (
                      <div key={index} className="bg-secondary/10 p-3 rounded-md">
                        <div className="flex justify-between items-center">
                          <span>{item.metric}</span>
                          <span className="font-medium">{item.value}%</span>
                        </div>
                        <div className="mt-2 h-2 bg-secondary/20 rounded-full overflow-hidden">
                          <div 
                            className={`h-2 rounded-full ${item.value >= 95 ? 'bg-green-500' : item.value >= 90 ? 'bg-primary' : 'bg-yellow-500'}`} 
                            style={{ width: `${item.value}%` }}
                          ></div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                
                <div>
                  <h3 className="font-medium mb-4">Health & Safety Compliance</h3>
                  <div className="space-y-4">
                    <div className="bg-green-50 border-l-4 border-green-500 p-3">
                      <div className="flex items-center">
                        <ShieldCheck className="h-5 w-5 mr-2 text-green-500" />
                        <div>
                          <div className="font-medium">Health Inspection</div>
                          <div className="text-sm text-muted-foreground">Passed on June 5, 2023</div>
                        </div>
                      </div>
                    </div>
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="border-b">
                          <th className="text-left py-2">Regulation</th>
                          <th className="text-left py-2">Status</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr className="border-b">
                          <td className="py-2">Food Safety Standards</td>
                          <td className="py-2"><span className="px-2 py-1 text-xs bg-green-100 text-green-800 rounded-md">Compliant</span></td>
                        </tr>
                        <tr className="border-b">
                          <td className="py-2">Hygiene Protocols</td>
                          <td className="py-2"><span className="px-2 py-1 text-xs bg-green-100 text-green-800 rounded-md">Compliant</span></td>
                        </tr>
                        <tr className="border-b">
                          <td className="py-2">Equipment Sanitization</td>
                          <td className="py-2"><span className="px-2 py-1 text-xs bg-green-100 text-green-800 rounded-md">Compliant</span></td>
                        </tr>
                        <tr>
                          <td className="py-2">Ingredient Handling</td>
                          <td className="py-2"><span className="px-2 py-1 text-xs bg-green-100 text-green-800 rounded-md">Compliant</span></td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="supply">
          <Card>
            <CardHeader>
              <CardTitle>Supply Chain Coordination</CardTitle>
              <CardDescription>Connect with milling companies for flour supply</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <table className="w-full border-collapse">
                  <thead>
                    <tr className="text-left border-b">
                      <th className="pb-2 font-medium">Request ID</th>
                      <th className="pb-2 font-medium">Material</th>
                      <th className="pb-2 font-medium">Quantity</th>
                      <th className="pb-2 font-medium">Supplier</th>
                      <th className="pb-2 font-medium">Status</th>
                      <th className="pb-2 font-medium">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {supplyRequests.map((request) => (
                      <tr key={request.id} className="border-b">
                        <td className="py-3">{request.id}</td>
                        <td className="py-3">{request.type}</td>
                        <td className="py-3">{request.quantity} {request.unit}</td>
                        <td className="py-3">{request.supplier}</td>
                        <td className="py-3">
                          <span className={`px-2 py-1 text-xs rounded-md ${
                            request.status === 'Delivered' 
                              ? 'bg-green-100 text-green-800' 
                              : request.status === 'In Transit'
                              ? 'bg-blue-100 text-blue-800'
                              : 'bg-yellow-100 text-yellow-800'
                          }`}>
                            {request.status}
                          </span>
                        </td>
                        <td className="py-3">
                          <button className="px-2 py-1 text-xs bg-secondary text-secondary-foreground rounded-md">
                            Details
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                
                <div className="bg-secondary/10 p-4 rounded-md">
                  <h3 className="font-medium mb-4">New Supply Request</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="block text-sm font-medium">Material Type</label>
                      <select className="w-full p-2 border border-input rounded-md bg-background">
                        <option>Wheat Flour</option>
                        <option>Yeast</option>
                        <option>Salt</option>
                        <option>Other Ingredients</option>
                      </select>
                    </div>
                    <div className="space-y-2">
                      <label className="block text-sm font-medium">Quantity</label>
                      <div className="flex">
                        <input
                          type="number"
                          className="w-full p-2 border border-input rounded-l-md bg-background"
                          placeholder="Enter amount"
                        />
                        <select className="p-2 border border-l-0 border-input rounded-r-md bg-background">
                          <option>tons</option>
                          <option>kg</option>
                          <option>bags</option>
                        </select>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="block text-sm font-medium">Preferred Supplier</label>
                      <select className="w-full p-2 border border-input rounded-md bg-background">
                        <option>Delta Mills</option>
                        <option>Cairo Mills</option>
                        <option>Egypt Ingredients</option>
                        <option>Any Available</option>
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
      </Tabs>
    </div>
  );
};

export default BakeryDashboard;
