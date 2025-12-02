import { LoginForm } from '@/components/auth/LoginForm';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ParkingSquare } from 'lucide-react';
import Link from 'next/link';

export default function LoginPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="w-full max-w-md">
        <div className="mx-auto flex flex-col items-center justify-center text-center mb-6">
          <div className="bg-primary text-primary-foreground rounded-full p-3 mb-4">
            <ParkingSquare className="h-8 w-8" />
          </div>
          <h1 className="text-3xl font-headline font-bold text-primary">
            Welcome to Fedpark Smart
          </h1>
          <p className="text-muted-foreground mt-2">
            Find and book your parking spot intelligently.
          </p>
        </div>
        <Card>
          <CardHeader>
            <CardTitle className="font-headline text-2xl">Login</CardTitle>
            <CardDescription>Enter your credentials to access your account.</CardDescription>
          </CardHeader>
          <CardContent>
            <LoginForm />
          </CardContent>
        </Card>
        <p className="mt-4 text-center text-sm text-muted-foreground">
          Don&apos;t have an account?{' '}
          <Link href="/signup" className="font-semibold text-primary hover:underline">
            Sign up
          </Link>
        </p>
      </div>
    </div>
  );
}
