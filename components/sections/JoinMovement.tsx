'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Container } from '@/components/ui/Container';
import { Card } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { SECTION_IDS } from '@/lib/constants';
import { cn } from '@/lib/utils';
import { Mail, CheckCircle2, AlertCircle } from 'lucide-react';

const formSchema = z.object({
  email: z.string().email('Please enter a valid email address'),
  name: z.string().min(2, 'Name must be at least 2 characters'),
});

type FormData = z.infer<typeof formSchema>;

interface JoinMovementProps {
  className?: string;
}

export default function JoinMovement({ className }: JoinMovementProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<FormData>({
    resolver: zodResolver(formSchema),
  });

  const onSubmit = async (data: FormData) => {
    setIsSubmitting(true);
    setSubmitStatus('idle');

    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1500));
      
      // In a real app, you would send this to your API:
      // await fetch('/api/newsletter', { method: 'POST', body: JSON.stringify(data) });
      
      console.log('Form submitted:', data);
      setSubmitStatus('success');
      reset();
      
      // Reset success message after 5 seconds
      setTimeout(() => {
        setSubmitStatus('idle');
      }, 5000);
    } catch (error) {
      console.error('Form submission error:', error);
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id={SECTION_IDS.joinMovement}
      className={cn(
        'relative overflow-hidden section',
        className
      )}
    >
      {/* Background gradient - brighter for CTA */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0A2A43] via-[#1F6FA8] to-[#0A2A43]" />
      
      {/* Light rays effect */}
      <div className="absolute inset-0 opacity-15">
        <div className="absolute top-1/4 left-1/4 w-1 h-full bg-gradient-to-b from-transparent via-[rgba(111,210,255,0.4)] to-transparent blur-sm" />
        <div className="absolute top-1/3 right-1/4 w-1 h-full bg-gradient-to-b from-transparent via-[rgba(111,210,255,0.3)] to-transparent blur-sm" />
      </div>
      
      {/* Grain texture overlay */}
      <div className="absolute inset-0 z-10 texture-grain opacity-20" />

      {/* Content */}
      <Container className="relative z-20 py-20 md:py-32">
        {/* Section Title */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16 md:mb-24"
        >
          <h2 className="headline-section mb-4">
            Join the Movement
          </h2>
          <p className="body-large text-[rgba(230,242,248,0.9)] max-w-2xl mx-auto">
            Be part of a global community dedicated to protecting our ocean. Get updates, resources, and opportunities to make a difference.
          </p>
        </motion.div>

        {/* Form Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.8 }}
          className="max-w-2xl mx-auto"
        >
          <Card variant="feature" className="p-8 md:p-12">
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              {/* Name Field */}
              <div>
                <label
                  htmlFor="name"
                  className="block body-base mb-2 text-[rgba(230,242,248,0.9)]"
                >
                  Name
                </label>
                <Input
                  id="name"
                  type="text"
                  placeholder="Your name"
                  {...register('name')}
                  className={cn(
                    errors.name && 'border-[rgba(252,129,129,0.5)]'
                  )}
                  aria-invalid={errors.name ? 'true' : 'false'}
                  aria-describedby={errors.name ? 'name-error' : undefined}
                />
                {errors.name && (
                  <motion.p
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    id="name-error"
                    className="mt-2 body-sm text-[rgba(252,129,129,0.9)] flex items-center gap-2"
                    role="alert"
                  >
                    <AlertCircle className="w-4 h-4" />
                    {errors.name.message}
                  </motion.p>
                )}
              </div>

              {/* Email Field */}
              <div>
                <label
                  htmlFor="email"
                  className="block body-base mb-2 text-[rgba(230,242,248,0.9)]"
                >
                  Email Address
                </label>
                <Input
                  id="email"
                  type="email"
                  placeholder="your.email@example.com"
                  {...register('email')}
                  className={cn(
                    errors.email && 'border-[rgba(252,129,129,0.5)]'
                  )}
                  aria-invalid={errors.email ? 'true' : 'false'}
                  aria-describedby={errors.email ? 'email-error' : undefined}
                />
                {errors.email && (
                  <motion.p
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    id="email-error"
                    className="mt-2 body-sm text-[rgba(252,129,129,0.9)] flex items-center gap-2"
                    role="alert"
                  >
                    <AlertCircle className="w-4 h-4" />
                    {errors.email.message}
                  </motion.p>
                )}
              </div>

              {/* Submit Button */}
              <Button
                type="submit"
                variant="primary"
                disabled={isSubmitting}
                className="w-full"
              >
                {isSubmitting ? (
                  <span className="flex items-center gap-2">
                    <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
                    Subscribing...
                  </span>
                ) : (
                  <span className="flex items-center gap-2">
                    <Mail className="w-5 h-5" />
                    Subscribe & Protect the Ocean
                  </span>
                )}
              </Button>

              {/* Success Message */}
              {submitStatus === 'success' && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-4 rounded-lg bg-[rgba(79,209,199,0.1)] border border-[rgba(79,209,199,0.3)]"
                  role="alert"
                >
                  <div className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[rgba(79,209,199,0.9)]" />
                    <p className="body-base text-[rgba(79,209,199,0.9)]">
                      Thank you for joining! Check your email to confirm your subscription.
                    </p>
                  </div>
                </motion.div>
              )}

              {/* Error Message */}
              {submitStatus === 'error' && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-4 rounded-lg bg-[rgba(252,129,129,0.1)] border border-[rgba(252,129,129,0.3)]"
                  role="alert"
                >
                  <div className="flex items-center gap-3">
                    <AlertCircle className="w-5 h-5 text-[rgba(252,129,129,0.9)]" />
                    <p className="body-base text-[rgba(252,129,129,0.9)]">
                      Something went wrong. Please try again later.
                    </p>
                  </div>
                </motion.div>
              )}
            </form>

            {/* Privacy Note */}
            <p className="mt-6 body-muted text-sm text-center">
              We respect your privacy. Unsubscribe at any time.
            </p>
          </Card>
        </motion.div>

        {/* Additional CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '100px' }}
          transition={{ duration: 0.8 }}
          className="mt-16 md:mt-24 text-center"
        >
          <p className="body-large text-[rgba(230,242,248,0.8)] mb-6">
            Want to do more?
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="secondary">
              Get Involved
            </Button>
            <Button variant="ghost">
              Learn More
            </Button>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}

