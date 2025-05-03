
import React from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import { useAuth, UserRole } from '@/context/AuthContext';
import FollowUpDashboard from '@/components/departments/FollowUpDashboard';
import TransportationDashboard from '@/components/departments/TransportationDashboard';
import DistributionDashboard from '@/components/departments/DistributionDashboard';
import ProductionDashboard from '@/components/departments/ProductionDashboard';
import SiloDashboard from '@/components/companies/SiloDashboard';
import BakeryDashboard from '@/components/companies/BakeryDashboard';
import MillingDashboard from '@/components/companies/MillingDashboard';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

const Dashboard: React.FC = () => {
  const { user } = useAuth();

  const renderDashboardByRole = () => {
    if (!user) return null;

    switch (user.role as UserRole) {
      case 'follow-up':
        return <FollowUpDashboard />;
      case 'transportation':
        return <TransportationDashboard />;
      case 'distribution':
        return <DistributionDashboard />;
      case 'production':
        return <ProductionDashboard />;
      case 'silo':
        return <SiloDashboard />;
      case 'bakery':
        return <BakeryDashboard />;
      case 'milling':
        return <MillingDashboard />;
      case 'admin':
        return <AdminDashboard />;
      default:
        return <div>Unknown role</div>;
    }
  };

  return (
    <DashboardLayout>
      <div className="mb-6">
        <h1 className="text-3xl font-bold">{getDashboardTitle(user?.role as UserRole)}</h1>
        <p className="text-muted-foreground">Welcome back, {user?.name}</p>
      </div>
      {renderDashboardByRole()}
    </DashboardLayout>
  );
};

const AdminDashboard: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-lg font-medium">Follow-Up</CardTitle>
            <CardDescription>Task verification status</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">50 tasks</div>
            <p className="text-xs text-muted-foreground">27 completed</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-lg font-medium">Transportation</CardTitle>
            <CardDescription>Active shipments</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">12 shipments</div>
            <p className="text-xs text-muted-foreground">92% on-time</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-lg font-medium">Distribution</CardTitle>
            <CardDescription>Weekly allocation</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">2,450 tons</div>
            <p className="text-xs text-muted-foreground">+15% from last week</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-lg font-medium">Production</CardTitle>
            <CardDescription>Monthly procurement</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">8,750 tons</div>
            <p className="text-xs text-muted-foreground">35% local, 65% imported</p>
          </CardContent>
        </Card>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-lg font-medium">Silo Companies</CardTitle>
            <CardDescription>Storage capacity utilization</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">82%</div>
            <p className="text-xs text-muted-foreground">4,950 of 6,000 tons</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-lg font-medium">Bakery Companies</CardTitle>
            <CardDescription>Daily production</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">3,450 kg</div>
            <p className="text-xs text-muted-foreground">98% order fulfillment</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-lg font-medium">Milling Companies</CardTitle>
            <CardDescription>Daily milling rate</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">135 tons/day</div>
            <p className="text-xs text-muted-foreground">95% efficiency</p>
          </CardContent>
        </Card>
      </div>
      
      <Card>
        <CardHeader>
          <CardTitle>System Overview</CardTitle>
          <CardDescription>Comprehensive wheat tracking system status</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="bg-secondary/10 p-4 rounded-md">
              <h3 className="font-medium mb-2">Current Alerts</h3>
              <ul className="space-y-2">
                <li className="flex items-center text-red-600">
                  <span className="mr-2">●</span>
                  <span>Weight discrepancy detected in shipment SH-1000 (-0.8 tons)</span>
                </li>
                <li className="flex items-center text-yellow-600">
                  <span className="mr-2">●</span>
                  <span>Cairo Bakeries inventory level below threshold (45%)</span>
                </li>
                <li className="flex items-center text-yellow-600">
                  <span className="mr-2">●</span>
                  <span>Giza Flour Mill non-compliant with quality standards</span>
                </li>
              </ul>
            </div>
            
            <div className="bg-secondary/10 p-4 rounded-md">
              <h3 className="font-medium mb-2">System Health</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div>
                  <div className="text-sm font-medium">Database</div>
                  <div className="flex items-center">
                    <span className="h-2 w-2 rounded-full bg-green-500 mr-2"></span>
                    <span className="text-sm">Operational</span>
                  </div>
                </div>
                <div>
                  <div className="text-sm font-medium">API Services</div>
                  <div className="flex items-center">
                    <span className="h-2 w-2 rounded-full bg-green-500 mr-2"></span>
                    <span className="text-sm">Operational</span>
                  </div>
                </div>
                <div>
                  <div className="text-sm font-medium">Storage</div>
                  <div className="flex items-center">
                    <span className="h-2 w-2 rounded-full bg-green-500 mr-2"></span>
                    <span className="text-sm">Operational</span>
                  </div>
                </div>
                <div>
                  <div className="text-sm font-medium">Authentication</div>
                  <div className="flex items-center">
                    <span className="h-2 w-2 rounded-full bg-green-500 mr-2"></span>
                    <span className="text-sm">Operational</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

const getDashboardTitle = (role: UserRole | undefined): string => {
  switch (role) {
    case 'follow-up':
      return 'Follow-Up Department Dashboard';
    case 'transportation':
      return 'Transportation Department Dashboard';
    case 'distribution':
      return 'Distribution Department Dashboard';
    case 'production':
      return 'Production Department Dashboard';
    case 'silo':
      return 'Silo Company Dashboard';
    case 'bakery':
      return 'Bakery Company Dashboard';
    case 'milling':
      return 'Milling Company Dashboard';
    case 'admin':
      return 'Admin Dashboard';
    default:
      return 'Dashboard';
  }
};

export default Dashboard;
