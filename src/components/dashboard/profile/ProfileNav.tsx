"use client";

import type { ProfileSection } from '@/app/dashboard/profile/page';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';

type ProfileNavProps = {
  sections: ProfileSection[];
  activeSection: ProfileSection['id'];
  setActiveSection: (id: ProfileSection['id']) => void;
};

export function ProfileNav({ sections, activeSection, setActiveSection }: ProfileNavProps) {
  return (
    <>
      {/* Mobile Tabs */}
      <div className="md:hidden">
        <Tabs value={activeSection} onValueChange={(value) => setActiveSection(value as ProfileSection['id'])} className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            {sections.slice(0,3).map(section => (
              <TabsTrigger key={section.id} value={section.id}>{section.label}</TabsTrigger>
            ))}
          </TabsList>
           <TabsList className="grid w-full grid-cols-2 mt-2">
            {sections.slice(3).map(section => (
              <TabsTrigger key={section.id} value={section.id}>{section.label}</TabsTrigger>
            ))}
          </TabsList>
        </Tabs>
      </div>

      {/* Desktop Sidebar */}
      <nav className="hidden md:flex flex-col space-y-2">
        {sections.map(section => (
          <Button
            key={section.id}
            variant="ghost"
            className={cn(
              "w-full justify-start gap-2",
              activeSection === section.id && "bg-accent text-accent-foreground"
            )}
            onClick={() => setActiveSection(section.id)}
          >
            <section.icon className="h-5 w-5" />
            <span>{section.label}</span>
          </Button>
        ))}
      </nav>
    </>
  );
}
