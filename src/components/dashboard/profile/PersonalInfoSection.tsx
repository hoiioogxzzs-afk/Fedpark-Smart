"use client";

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ProfileForm } from '@/components/dashboard/ProfileForm';
import { PasswordChangeForm } from '@/components/dashboard/profile/PasswordChangeForm';
import { Edit, X } from 'lucide-react';

export function PersonalInfoSection() {
  const [isEditing, setIsEditing] = useState(false);

  return (
    <div className="space-y-8">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
            <div>
                <CardTitle className="font-headline">Personal Information</CardTitle>
                <CardDescription>Update your personal details here.</CardDescription>
            </div>
            <Button variant="outline" size="sm" onClick={() => setIsEditing(!isEditing)}>
                {isEditing ? <><X className="mr-2 h-4 w-4" />Cancel</> : <><Edit className="mr-2 h-4 w-4" />Edit</>}
            </Button>
        </CardHeader>
        <CardContent>
          <ProfileForm isEditing={isEditing} onSave={() => setIsEditing(false)} />
        </CardContent>
      </Card>
      
      <Card>
        <CardHeader>
          <CardTitle className="font-headline">Change Password</CardTitle>
          <CardDescription>For your security, we recommend using a strong password.</CardDescription>
        </CardHeader>
        <CardContent>
          <PasswordChangeForm />
        </CardContent>
      </Card>
    </div>
  );
}
