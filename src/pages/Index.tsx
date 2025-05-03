
import React from 'react';
import { useAuth } from '@/context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Wheat } from 'lucide-react';

const Index = () => {
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();
  
  const handleGetStarted = () => {
    navigate(isAuthenticated ? '/dashboard' : '/login');
  };
  
  return (
    <div className="min-h-screen wheat-pattern-bg">
      <header className="bg-background border-b">
        <div className="container mx-auto flex items-center justify-between p-4">
          <div className="flex items-center">
            <Wheat className="h-8 w-8 text-primary mr-2" />
            <span className="text-2xl font-bold">EWTS</span>
          </div>
          <div>
            <Button onClick={() => navigate('/login')} variant={isAuthenticated ? "ghost" : "default"}>
              {isAuthenticated ? 'Go to Dashboard' : 'Sign In'}
            </Button>
          </div>
        </div>
      </header>
      
      <main>
        <section className="py-20 px-4">
          <div className="container mx-auto text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">Egyptian Wheat Tracking System</h1>
            <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-3xl mx-auto">
              A comprehensive platform for monitoring and managing the wheat supply chain across Egypt's agricultural sector
            </p>
            <Button onClick={handleGetStarted} size="lg" className="text-lg px-8">
              {isAuthenticated ? 'Go to Dashboard' : 'Get Started'}
            </Button>
          </div>
        </section>
        
        <section className="py-16 bg-muted/30">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-center mb-12">Unified Wheat Management</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="bg-card rounded-lg p-6 text-center shadow-sm">
                <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Wheat className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-2">Production & Import</h3>
                <p className="text-muted-foreground">
                  Track wheat procurement from local farms and international suppliers
                </p>
              </div>
              <div className="bg-card rounded-lg p-6 text-center shadow-sm">
                <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Wheat className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-2">Storage & Processing</h3>
                <p className="text-muted-foreground">
                  Monitor wheat storage in silos and transformation into flour at milling facilities
                </p>
              </div>
              <div className="bg-card rounded-lg p-6 text-center shadow-sm">
                <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Wheat className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-2">Distribution & Baking</h3>
                <p className="text-muted-foreground">
                  Track the journey of wheat products to bakeries and final distribution
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
      
      <footer className="bg-secondary text-secondary-foreground py-8">
        <div className="container mx-auto px-4 text-center">
          <p className="mb-4">Egyptian Wheat Tracking System</p>
          <p className="text-sm opacity-75">© 2023 Ministry of Agriculture and Land Reclamation</p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
