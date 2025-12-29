import { useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { useToast } from '@/hooks/use-toast';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Loader2 } from 'lucide-react';

const AuthCallback = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { login } = useAuth();
  const { toast } = useToast();

  useEffect(() => {
    const handleCallback = async () => {
      const code = searchParams.get('code');
      const error = searchParams.get('error');
      const errorDescription = searchParams.get('error_description');

      if (error) {
        toast({
          title: 'SSO Login Failed',
          description: errorDescription || 'An error occurred during authentication.',
          variant: 'destructive',
        });
        navigate('/login');
        return;
      }

      if (code) {
        // TODO: Exchange authorization code for access token
        // This requires a backend endpoint to securely exchange the code
        // For now, we'll simulate a successful login
        
        // In production, you would:
        // 1. Send the code to your backend
        // 2. Backend exchanges code for tokens with Azure AD
        // 3. Backend validates the tokens
        // 4. Backend creates a session for the user
        
        // Simulated login (replace with actual token exchange)
        setTimeout(() => {
          const success = login('azure-user', 'sso-authenticated');
          
          if (success) {
            toast({
              title: 'SSO Login Successful',
              description: 'Welcome! You have been authenticated via Azure AD.',
            });
            navigate('/');
          } else {
            toast({
              title: 'Login Failed',
              description: 'Failed to create session.',
              variant: 'destructive',
            });
            navigate('/login');
          }
        }, 1500);
      } else {
        toast({
          title: 'Invalid Response',
          description: 'No authorization code received.',
          variant: 'destructive',
        });
        navigate('/login');
      }
    };

    handleCallback();
  }, [searchParams, navigate, login, toast]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <CardTitle>Authenticating</CardTitle>
          <CardDescription>
            Please wait while we complete your sign-in...
          </CardDescription>
        </CardHeader>
        <CardContent className="flex justify-center py-8">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </CardContent>
      </Card>
    </div>
  );
};

export default AuthCallback;
