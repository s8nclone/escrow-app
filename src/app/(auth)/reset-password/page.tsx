'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Controller, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { resetPasswordSchema, ResetPasswordFormData } from '@/lib/validators/auth';
import { authApi } from '@/lib/api/auth';
import { Alert } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { Field, FieldError, FieldGroup, FieldLabel } from '@/components/ui/field';
import { InputGroup, InputGroupAddon, InputGroupInput } from '@/components/ui/input-group';
import { EyeIcon, EyeOffIcon } from 'lucide-react';

export default function ResetPasswordPage() {
  const [isSuccess, setIsSuccess] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const {
    handleSubmit,
    control,
  } = useForm<ResetPasswordFormData>({
    resolver: zodResolver(resetPasswordSchema),
  });

  const onSubmit = async (data: ResetPasswordFormData) => {
    setIsLoading(true);
    setError('');
    try {
      await authApi.resetPassword(data.password);
      setIsSuccess(true);
    } catch (err: any) {
      setError(err.message || 'Failed to reset password.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-1">
        <h1 className="text-2xl font-bold text-dark">Set new password</h1>
        <p className="text-sm text-dark-muted">Create a strong, secure password for your account.</p>
      </div>

      {isSuccess ? (
        <Alert variant="success" title="Password Reset Complete">
          <p className="mb-3">Your password has been successfully updated. You can now log in with your new credentials.</p>
          <Button className="w-full">
            <Link href="/login">
              Log In Now
            </Link>
          </Button>
        </Alert>
      ) : (
        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
          {error && <Alert variant="error">{error}</Alert>}

          <FieldGroup>
            <Controller
              name="password"
              control={control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="newPassword">New Password</FieldLabel>
                  <InputGroup>
                    <InputGroupInput
                      {...field}
                      type={showNewPassword ? "text" : "password"}
                      id="newPassword"
                      aria-invalid={fieldState.invalid}
                      placeholder="Minimum of 8 characters"
                    />
                    <InputGroupAddon
                      align="inline-end"
                      onClick={() => setShowNewPassword(!showNewPassword)}
                      className="cursor-pointer transition-all duration-100"
                    >
                      {showNewPassword ? <EyeIcon /> : <EyeOffIcon />}
                    </InputGroupAddon>
                  </InputGroup>
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />

            <Controller
              name="confirmPassword"
              control={control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="confirmPassword">Confirm New Password</FieldLabel>
                  <InputGroup>
                    <InputGroupInput
                      {...field}
                      type={showConfirmPassword ? "text" : "password"}
                      id="confirmPassword"
                      aria-invalid={fieldState.invalid}
                      placeholder="Re-enter new password"
                    />
                    <InputGroupAddon
                      align="inline-end"
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                      className="cursor-pointer transition-all duration-100"
                    >
                      {showConfirmPassword ? <EyeIcon /> : <EyeOffIcon />}
                    </InputGroupAddon>
                  </InputGroup>
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
          </FieldGroup>

          <Button type="submit" size="lg" className="w-full mt-2" disabled={isLoading}>
            {isLoading ? 'Updating Password...' : 'Reset Password'}
          </Button>
        </form>
      )}
    </div>
  );
}
