
import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { PieChart, BarChart, AreaChart } from 'recharts';
import { Shield, ShieldCheck, Users } from 'lucide-react';

const taskData = [
  { name: 'Pending', value: 15, fill: '#E3CA72' },
  { name: 'In Progress', value: 8, fill: '#6B8E23' },
  { name: 'Completed', value: 27, fill: '#5A3921' },
];

const weightData = [
  { name: 'Silo A', actual: 1200, reported: 1220 },
  { name: 'Silo B', actual: 980, reported: 970 },
  { name: 'Bakery C', actual: 450, reported: 455 },
  { name: 'Mill D', actual: 780, reported: 790 },
  { name: 'Silo E', actual: 1100, reported: 1100 },
];

const monthlyData = [
  { name: 'Jan', value: 4000 },
  { name: 'Feb', value: 3000 },
  { name: 'Mar', value: 2000 },
  { name: 'Apr', value: 2780 },
  { name: 'May', value: 1890 },
  { name: 'Jun', value: 2390 },
  { name: 'Jul', value: 3490 },
];

const FollowUpDashboard: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row gap-4">
        <Card className="flex-1">
          <CardHeader className="pb-2">
            <CardTitle className="text-lg font-medium flex items-center">
              <Shield className="mr-2 h-4 w-4 text-primary" /> Task Overview
            </CardTitle>
            <CardDescription>Current verification tasks status</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[200px] flex items-center justify-center">
              <PieChart width={200} height={200} data={taskData}>
                {/* Pie Chart would be implemented here */}
                <text x={100} y={100} textAnchor="middle" dominantBaseline="middle">
                  50 Tasks
                </text>
              </PieChart>
            </div>
          </CardContent>
        </Card>
        
        <Card className="flex-1">
          <CardHeader className="pb-2">
            <CardTitle className="text-lg font-medium flex items-center">
              <ShieldCheck className="mr-2 h-4 w-4 text-primary" /> Weight Verification
            </CardTitle>
            <CardDescription>Actual vs. Reported weights (tons)</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[200px] flex items-center justify-center">
              <BarChart width={300} height={200} data={weightData}>
                {/* Bar Chart would be implemented here */}
                <text x={150} y={100} textAnchor="middle" dominantBaseline="middle">
                  Weight Comparison Chart
                </text>
              </BarChart>
            </div>
          </CardContent>
        </Card>
      </div>
      
      <Tabs defaultValue="companies">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="companies">Company Overview</TabsTrigger>
          <TabsTrigger value="reports">Data Reports</TabsTrigger>
          <TabsTrigger value="compliance">Compliance</TabsTrigger>
        </TabsList>
        <TabsContent value="companies">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Users className="mr-2 h-4 w-4" /> Affiliated Companies
              </CardTitle>
              <CardDescription>Current stock and compliance status</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <table className="w-full border-collapse">
                  <thead>
                    <tr className="text-left border-b">
                      <th className="pb-2 font-medium">Company</th>
                      <th className="pb-2 font-medium">Type</th>
                      <th className="pb-2 font-medium">Stock Level</th>
                      <th className="pb-2 font-medium">Compliance</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b">
                      <td className="py-3">Central Silo Alexandria</td>
                      <td className="py-3">Silo</td>
                      <td className="py-3">85%</td>
                      <td className="py-3"><span className="px-2 py-1 text-xs bg-green-100 text-green-800 rounded-md">Compliant</span></td>
                    </tr>
                    <tr className="border-b">
                      <td className="py-3">Delta Mills</td>
                      <td className="py-3">Milling</td>
                      <td className="py-3">62%</td>
                      <td className="py-3"><span className="px-2 py-1 text-xs bg-green-100 text-green-800 rounded-md">Compliant</span></td>
                    </tr>
                    <tr className="border-b">
                      <td className="py-3">Cairo Bakeries</td>
                      <td className="py-3">Bakery</td>
                      <td className="py-3">45%</td>
                      <td className="py-3"><span className="px-2 py-1 text-xs bg-yellow-100 text-yellow-800 rounded-md">Review Needed</span></td>
                    </tr>
                    <tr className="border-b">
                      <td className="py-3">Upper Egypt Silos</td>
                      <td className="py-3">Silo</td>
                      <td className="py-3">90%</td>
                      <td className="py-3"><span className="px-2 py-1 text-xs bg-green-100 text-green-800 rounded-md">Compliant</span></td>
                    </tr>
                    <tr>
                      <td className="py-3">Giza Flour Mill</td>
                      <td className="py-3">Milling</td>
                      <td className="py-3">30%</td>
                      <td className="py-3"><span className="px-2 py-1 text-xs bg-red-100 text-red-800 rounded-md">Non-compliant</span></td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="reports">
          <Card>
            <CardHeader>
              <CardTitle>Monthly Verification Reports</CardTitle>
              <CardDescription>Historical data on weight checks and verifications</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-[300px] flex items-center justify-center">
                <AreaChart width={600} height={300} data={monthlyData}>
                  {/* Area Chart would be implemented here */}
                  <text x={300} y={150} textAnchor="middle" dominantBaseline="middle">
                    Monthly Verification Trend
                  </text>
                </AreaChart>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="compliance">
          <Card>
            <CardHeader>
              <CardTitle>Compliance Reports</CardTitle>
              <CardDescription>Quality and process compliance status</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <Card>
                    <CardHeader className="pb-2">
                      <CardTitle className="text-sm font-medium">Weight Accuracy</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="text-2xl font-bold">98.2%</div>
                      <p className="text-xs text-muted-foreground">+2.1% from last month</p>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardHeader className="pb-2">
                      <CardTitle className="text-sm font-medium">Process Compliance</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="text-2xl font-bold">94.5%</div>
                      <p className="text-xs text-muted-foreground">-0.8% from last month</p>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardHeader className="pb-2">
                      <CardTitle className="text-sm font-medium">Quality Standards</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="text-2xl font-bold">96.7%</div>
                      <p className="text-xs text-muted-foreground">+1.4% from last month</p>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default FollowUpDashboard;
