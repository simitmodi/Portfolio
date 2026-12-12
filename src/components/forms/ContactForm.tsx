'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm, type SubmitHandler } from 'react-hook-form';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { CheckCircle2, Loader2, Send } from 'lucide-react';
import { useRef, useState } from 'react';
import { db } from '@/lib/firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { contactFormSchema, type ContactFormValues } from '@/lib/validation';

const ContactForm = () => {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const mountTimeRef = useRef<number>(Date.now());

  const form = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      name: '',
      email: '',
      message: '',
      website: '',
    },
  });

  const onSubmit: SubmitHandler<ContactFormValues> = async (data) => {
    // Honeypot & instant-bot submission protection
    if (data.website && data.website.length > 0) {
      return;
    }
    if (Date.now() - mountTimeRef.current < 1500) {
      toast({
        title: 'Please wait a moment',
        description: 'Please take a moment before submitting the form.',
        variant: 'destructive',
      });
      return;
    }

    setIsSubmitting(true);
    setSubmitted(false);
    try {
      await addDoc(collection(db, 'contacts'), {
        name: data.name.trim(),
        email: data.email.trim(),
        message: data.message.trim(),
        createdAt: serverTimestamp(),
      });

      setSubmitted(true);
      toast({
        title: 'Message Sent',
        description: 'Thanks for reaching out. Your message has been received.',
      });
      form.reset();
    } catch (error) {
      console.error('Error submitting contact form:', error);
      toast({
        title: 'Unable to Send Message',
        description: 'Something went wrong while saving your message. Please try emailing directly.',
        variant: 'destructive',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Card className="w-full border-border bg-card shadow-none">
      <CardHeader>
        <CardTitle className="font-headline text-xl text-foreground">Send a Message</CardTitle>
        <CardDescription>
          Direct inquiry stored securely for review in my inbox.
        </CardDescription>
      </CardHeader>
      <CardContent>
        {submitted && (
          <div
            role="status"
            className="mb-5 flex items-center gap-2 rounded-md border border-primary/40 bg-primary/10 px-3.5 py-2.5 text-xs text-primary"
          >
            <CheckCircle2 className="h-4 w-4 flex-shrink-0" aria-hidden="true" />
            <span>Message sent successfully. Thank you for reaching out!</span>
          </div>
        )}

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4" noValidate>
            {/* Hidden honeypot field */}
            <div className="hidden" aria-hidden="true">
              <FormField
                control={form.control}
                name="website"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Website</FormLabel>
                    <FormControl>
                      <Input tabIndex={-1} autoComplete="off" {...field} />
                    </FormControl>
                  </FormItem>
                )}
              />
            </div>

            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Full Name</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="Your name"
                      autoComplete="name"
                      disabled={isSubmitting}
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Email Address</FormLabel>
                  <FormControl>
                    <Input
                      type="email"
                      placeholder="you@example.com"
                      autoComplete="email"
                      disabled={isSubmitting}
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="message"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Message</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="Tell me about the role, engineering problem, or collaboration..."
                      rows={4}
                      className="resize-y"
                      disabled={isSubmitting}
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <Button type="submit" className="h-11 w-full" disabled={isSubmitting}>
              {isSubmitting ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" aria-hidden="true" />
                  Sending...
                </>
              ) : (
                <>
                  <Send className="mr-2 h-4 w-4" aria-hidden="true" />
                  Send Message
                </>
              )}
            </Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
};

export default ContactForm;
