import Header from "@/components/Header";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useAuth } from '@/contexts/AuthContext'; 

interface SettingsLayoutProps {
  children: React.ReactNode;
  showBackButton?: boolean;
}

export const SettingsLayout = ({ children, showBackButton = true }: SettingsLayoutProps) => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const handleBackClick = () => {
    if (user?.role === 'ticket') {
      navigate('/');
    } else {
      navigate('/settings');
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="container mx-auto py-24 px-4 space-y-6">
        {showBackButton && (
          <Button variant="ghost" className="mb-4" onClick={handleBackClick}>
            <ArrowLeft className="h-4 w-4 mr-2" />
            {user?.role === 'ticket' ? 'Back to Home' : 'Back to Settings'}
          </Button>
        )}
        {children}
      </div>
    </div>
  );
};