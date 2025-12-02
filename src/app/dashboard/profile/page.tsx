import { User } from 'lucide-react';
import { ProfileForm } from '@/components/dashboard/ProfileForm';
import { FederatedLearningToggle } from '@/components/dashboard/FederatedLearningToggle';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function ProfilePage() {
  return (
    <div className="space-y-8 max-w-3xl mx-auto">
      <div className="flex items-center gap-4">
        <User className="h-8 w-8 text-primary" />
        <div>
          <h1 className="text-2xl font-bold font-headline">Profile Settings</h1>
          <p className="text-muted-foreground">Manage your account information and preferences.</p>
        </div>
      </div>
      
      <Card>
        <CardHeader>
            <CardTitle className="font-headline">Personal Information</CardTitle>
            <CardDescription>Update your personal details here.</CardDescription>
        </CardHeader>
        <CardContent>
            <ProfileForm />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
            <CardTitle className="font-headline">Privacy & Data</CardTitle>
            <CardDescription>Control how your data is used to improve our services.</CardDescription>
        </CardHeader>
        <CardContent>
            <FederatedLearningToggle />
        </CardContent>
      </Card>
    </div>
  );
}
