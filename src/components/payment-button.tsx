'use client';

import { useRouter } from 'next/navigation';
import { addDoc, collection, serverTimestamp } from 'firebase/firestore';

import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { useFirestore, useUser, errorEmitter, FirestorePermissionError } from '@/firebase';
import type { Package, Photographer } from '@/lib/data';

declare global {
  interface Window {
    Razorpay: any;
  }
}

interface PaymentButtonProps {
  packageInfo: Package;
  photographer: Photographer;
  children: React.ReactNode;
  variant?: 'default' | 'outline' | 'secondary' | 'ghost' | 'link' | null;
  size?: 'default' | 'sm' | 'lg' | 'icon' | null;
  className?: string;
}

export function PaymentButton({
  packageInfo,
  photographer,
  children,
  variant,
  size,
  className
}: PaymentButtonProps) {
  const router = useRouter();
  const { toast } = useToast();
  const firestore = useFirestore();
  const { user } = useUser();

  const handlePayment = async () => {
    if (!user) {
      toast({
        variant: 'destructive',
        title: 'Authentication Required',
        description: 'Please log in or sign up to make a booking.',
      });
      router.push('/login');
      return;
    }

    if (!firestore) {
        toast({
            variant: 'destructive',
            title: 'Error',
            description: 'Could not connect to the database.',
          });
        return;
    }

    const razorpayKey = process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID;

    if (!razorpayKey || razorpayKey === 'rzp_test_XXXXXXXXXXXXXX') {
        console.error("Razorpay Key ID is not defined in environment variables.");
        toast({
            variant: 'destructive',
            title: 'Configuration Error',
            description: 'Payment gateway is not configured correctly. Please add your Razorpay Key ID to the .env file.',
        });
        return;
    }

    const options = {
      key: razorpayKey,
      amount: packageInfo.price * 100,
      currency: 'INR',
      name: 'CaptureMemory',
      description: `Booking: ${packageInfo.name} with ${photographer.name}`,
      image: 'https://picsum.photos/seed/logo/128/128',
      handler: (response: any) => {
        const bookingsCol = collection(firestore, 'bookings');
        const bookingData = {
            customerId: user.uid,
            photographerId: photographer.id,
            packageId: packageInfo.id,
            bookingDate: serverTimestamp(),
            durationHours: 2, // Placeholder
            location: photographer.location,
            status: 'Confirmed',
            totalAmount: packageInfo.price,
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
        };

        addDoc(bookingsCol, bookingData)
          .then(bookingRef => {
            const transactionsCol = collection(firestore, 'transactions');
            const transactionData = {
                userId: user.uid,
                entityId: bookingRef.id,
                entityType: 'booking',
                razorpayOrderId: response.razorpay_order_id || null,
                razorpayPaymentId: response.razorpay_payment_id,
                amount: packageInfo.price,
                currency: 'INR',
                type: 'credit',
                status: 'successful',
                createdAt: serverTimestamp(),
                updatedAt: serverTimestamp(),
            };
            
            addDoc(transactionsCol, transactionData)
              .then(() => {
                toast({
                  title: 'Payment Successful!',
                  description: 'Your booking has been confirmed.',
                });
              })
              .catch(err => {
                const contextualError = new FirestorePermissionError({
                  path: transactionsCol.path,
                  operation: 'create',
                  requestResourceData: transactionData,
                });
                errorEmitter.emit('permission-error', contextualError);
              });
          })
          .catch(err => {
            const contextualError = new FirestorePermissionError({
              path: bookingsCol.path,
              operation: 'create',
              requestResourceData: bookingData,
            });
            errorEmitter.emit('permission-error', contextualError);
          });
      },
      prefill: {
        name: user.displayName || '',
        email: user.email || '',
      },
      notes: {
        photographerId: photographer.id,
        packageId: packageInfo.id,
        userId: user.uid,
      },
      theme: {
        color: '#2274A5',
      },
    };

    const rzp = new window.Razorpay(options);
    rzp.on('payment.failed', function (response: any) {
        toast({
            variant: 'destructive',
            title: 'Payment Failed',
            description: response.error.description,
          });
    });

    rzp.open();
  };

  return <Button onClick={handlePayment} variant={variant || undefined} size={size || undefined} className={className}>{children}</Button>;
}
