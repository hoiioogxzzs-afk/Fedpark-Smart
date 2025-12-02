import { SignupForm } from '@/components/auth/SignupForm';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ParkingSquare } from 'lucide-react';
import Link from 'next/link';

export default function SignupPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4 py-12">
      <div className="w-full max-w-md">
        <div className="mx-auto flex flex-col items-center justify-center text-center mb-6">
          <div className="bg-primary text-primary-foreground rounded-full p-3 mb-4">
            <ParkingSquare className="h-8 w-8" />
          </div>
          <h1 className="text-3xl font-headline font-bold text-primary">
            Create Your Account
          </h1>
          <p className="text-muted-foreground mt-2">
            Join Fedpark Smart to simplify your parking experience.
          </p>
        </div>
        <Card>
          <CardHeader>
            <CardTitle className="font-headline text-2xl">Sign Up</CardTitle>
            <CardDescription>Fill in the details below to create your account.</CardDescription>
          </CardHeader>
          <CardContent>
            <SignupForm />
          </CardContent>
        </Card>
        <p className="mt-4 text-center text-sm text-muted-foreground">
          Already have an account?{' '}
          <Link href="/login" className="font-semibold text-primary hover:underline">
            Login
          </Link>
        </p>
      </div>
    </div>
  );
}
