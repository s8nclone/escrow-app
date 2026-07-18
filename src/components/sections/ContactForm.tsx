"use client";

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
// Note: In a real environment, you'd import zodResolver and schemas:
// import { zodResolver } from '@hookform/resolvers/zod';
// import { contactFormSchema, type ContactFormData } from '@/lib/validators/contact';
// import { useContactMutation } from '@/hooks/useContactMutation';
import { Input } from '@/components/ui/Input';
import { Textarea } from '@/components/ui/Textarea';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { cn } from '@/lib/utils';

// Mock types for demonstration since schema isn't provided here
type ContactFormData = {
  name: string;
  email: string;
  subject: string;
  message: string;
};

export interface ContactFormProps {
  className?: string;
}

export function ContactForm({ className }: ContactFormProps) {
  const [success, setSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  
  // Basic react-hook-form setup
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<ContactFormData>({
    // resolver: zodResolver(contactFormSchema),
  });

  // const { mutateAsync } = useContactMutation();

  const onSubmit = async (data: ContactFormData) => {
    try {
      setErrorMsg('');
      setSuccess(false);
      // await mutateAsync(data);
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1500));
      setSuccess(true);
      reset();
    } catch (err: any) {
      setErrorMsg(err.message || 'Something went wrong. Please try again.');
    }
  };

  return (
    <Card className={cn('max-w-xl mx-auto', className)} padding="lg">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-dark mb-2">Get in Touch</h2>
        <p className="text-muted text-sm">
          Have a question? Our support team is here to help.
        </p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
        <Input
          id="name"
          label="Full Name"
          placeholder="John Doe"
          {...register('name', { required: 'Name is required' })}
          error={errors.name?.message}
        />
        
        <Input
          id="email"
          type="email"
          label="Email Address"
          placeholder="john@example.com"
          {...register('email', { required: 'Email is required' })}
          error={errors.email?.message}
        />
        
        <Input
          id="subject"
          label="Subject"
          placeholder="How can we help?"
          {...register('subject', { required: 'Subject is required' })}
          error={errors.subject?.message}
        />
        
        <Textarea
          id="message"
          label="Message"
          placeholder="Write your message here..."
          rows={5}
          {...register('message', { required: 'Message is required' })}
          error={errors.message?.message}
        />

        {errorMsg && (
          <div className="p-3 bg-red-50 text-red-700 text-sm rounded-md">
            {errorMsg}
          </div>
        )}

        {success && (
          <div className="p-3 bg-green-50 text-green-700 text-sm rounded-md">
            Your message has been sent successfully. We'll get back to you soon!
          </div>
        )}

        <Button
          type="submit"
          variant="primary"
          size="lg"
          className="w-full mt-4"
          disabled={isSubmitting}
        >
          {isSubmitting ? 'Sending...' : 'Send Message'}
        </Button>
      </form>
    </Card>
  );
}
