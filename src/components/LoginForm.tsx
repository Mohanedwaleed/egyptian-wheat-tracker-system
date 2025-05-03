
import React, { useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Shield } from 'lucide-react';

const LoginForm: React.FC = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [facility, setFacility] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  
  const { login } = useAuth();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!username || !password || !facility) {
      return;
    }
    
    setIsLoading(true);
    try {
      await login(username, password, facility);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card className="w-full max-w-md shadow-lg">
      <CardHeader className="space-y-1">
        <div className="flex items-center justify-center mb-2">
          <Shield className="h-10 w-10 text-primary" />
        </div>
        <CardTitle className="text-2xl text-center font-bold">Egyptian Wheat Tracking System</CardTitle>
        <CardDescription className="text-center">Sign in to access your dashboard</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="username">Username</Label>
            <Input 
              id="username" 
              placeholder="Enter your username" 
              value={username} 
              onChange={(e) => setUsername(e.target.value)} 
              required 
            />
          </div>
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <Label htmlFor="password">Password</Label>
              <Button type="button" variant="link" className="px-0 text-sm font-medium h-auto">
                Forgot password?
              </Button>
            </div>
            <Input 
              id="password" 
              type="password" 
              placeholder="Enter your password" 
              value={password} 
              onChange={(e) => setPassword(e.target.value)} 
              required 
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="facility">Select Facility</Label>
            <Select value={facility} onValueChange={setFacility}>
              <SelectTrigger id="facility" className="w-full">
                <SelectValue placeholder="Select your facility" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="follow-up">Follow-Up Department</SelectItem>
                <SelectItem value="transportation">Transportation Department</SelectItem>
                <SelectItem value="distribution">Distribution Department</SelectItem>
                <SelectItem value="production">Production Department</SelectItem>
                <SelectItem value="silo">Silo Company</SelectItem>
                <SelectItem value="bakery">Bakery Company</SelectItem>
                <SelectItem value="milling">Milling Company</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="flex items-center space-x-2">
            <Checkbox 
              id="remember" 
              checked={rememberMe}
              onCheckedChange={(checked) => setRememberMe(checked === true)}
            />
            <Label htmlFor="remember" className="text-sm font-medium leading-none cursor-pointer">
              Remember me
            </Label>
          </div>
          <Button type="submit" className="w-full" disabled={isLoading}>
            {isLoading ? "Signing in..." : "Sign In"}
          </Button>
          <div className="pt-2 text-xs text-center text-muted-foreground">
            <p>Demo credentials (use same password as username):</p>
            <p>admin, follow, transport, distribute, produce, silo, bakery, mill</p>
          </div>
        </form>
      </CardContent>
    </Card>
  );
};

export default LoginForm;
