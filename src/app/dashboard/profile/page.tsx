"use client";

import { useState } from 'react';
import { User, CreditCard, BrainCircuit, Bell, ShieldCheck, type LucideIcon } from 'lucide-react';
import { ProfileNav } from '@/components/dashboard/profile/ProfileNav';
import { PersonalInfoSection } from '@/components/dashboard/profile/PersonalInfoSection';
import { PaymentMethodsSection } from '@/components/dashboard/profile/PaymentMethodsSection';
import { FederatedLearningSection } from '@/components/dashboard/profile/FederatedLearningSection';
import { NotificationsSection } from '@/components/dashboard/profile/NotificationsSection';
import { PrivacySecuritySection } from '@/components/dashboard/profile/PrivacySecuritySection';

export type ProfileSection = {
  id: 'personal' | 'payment' | 'federated' | 'notifications' | 'privacy';
  label: string;
  icon: LucideIcon;
  component: () => JSX.Element;
};

const sections: ProfileSection[] = [
  { id: 'personal', label: 'Personal Information', icon: User, component: PersonalInfoSection },
  { id: 'payment', label: 'Payment Methods', icon: CreditCard, component: PaymentMethodsSection },
  { id: 'federated', label: 'Federated Learning', icon: BrainCircuit, component: FederatedLearningSection },
  { id: 'notifications', label: 'Notifications', icon: Bell, component: NotificationsSection },
  { id: 'privacy', label: 'Privacy & Security', icon: ShieldCheck, component: PrivacySecuritySection },
];

export default function ProfilePage() {
  const [activeSection, setActiveSection] = useState<ProfileSection['id']>('personal');
  const ActiveComponent = sections.find(s => s.id === activeSection)?.component;

  return (
    <div className="space-y-8">
       <div className="flex items-center gap-4">
        <User className="h-8 w-8 text-primary" />
        <div>
          <h1 className="text-2xl font-bold font-headline">Profile Settings</h1>
          <p className="text-muted-foreground">Manage your account information and preferences.</p>
        </div>
      </div>
      
      <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
        <div className="col-span-1">
          <ProfileNav sections={sections} activeSection={activeSection} setActiveSection={setActiveSection} />
        </div>
        <div className="md:col-span-3">
          {ActiveComponent && <ActiveComponent />}
        </div>
      </div>
    </div>
  );
}
