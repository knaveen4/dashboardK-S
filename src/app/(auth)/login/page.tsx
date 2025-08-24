"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { useAuth } from "@/hooks/use-auth";
import { useToast } from "@/hooks/use-toast";
import { Eye, EyeOff, Loader2, Mail, Lock } from "lucide-react";

const loginSchema = z.object({
  email: z.string().email({ message: "Invalid email address." }),
  password: z.string().min(1, { message: "Password is required." }),
});

type LoginFormValues = z.infer<typeof loginSchema>;

export default function LoginPage() {
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const { login } = useAuth();
  const { toast } = useToast();

  const form = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const onSubmit = async (data: LoginFormValues) => {
    setIsLoading(true);
    try {
      await login(data.email, data.password);
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Login Failed",
        description:
          error instanceof Error ? error.message : "An unknown error occurred.",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="relative flex min-h-screen items-center justify-center p-4">
      {/* Background: deep blue/purple radial gradients + faint grid */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(1200px_800px_at_10%_10%,#0b1020,transparent),radial-gradient(1000px_700px_at_90%_90%,#1a0b2e,transparent)]" />
        <div className="absolute inset-0 [mask-image:radial-gradient(60%_60%_at_50%_40%,black,transparent)] bg-[linear-gradient(0deg,rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:24px_24px]" />
      </div>

      {/* Glass card with soft border and glow */}
      <div className="relative w-full max-w-md">
        <div className="absolute -inset-[1px] rounded-3xl bg-gradient-to-br from-[#477CFB33] via-[#7B5CFA33] to-transparent blur-lg opacity-70" aria-hidden />
        <Card className="relative rounded-3xl border border-white/10 bg-white/[0.03] backdrop-blur-xl shadow-[inset_0_1px_0_0_rgba(255,255,255,0.05),0_20px_60px_-20px_rgba(0,0,0,0.5)] supports-[backdrop-filter]:bg-white/[0.03]">
          <CardHeader className="text-center space-y-2">
            <div className="flex items-center justify-center gap-3 text-4xl">
              <span aria-hidden>🐮</span>
              <span className="text-white/60 text-3xl">+</span>
              <span aria-hidden>🔒</span>
            </div>
            <CardTitle className="text-3xl font-semibold tracking-tight bg-clip-text text-transparent bg-gradient-to-b from-white to-white/70">
              Milch Hub
            </CardTitle>
            <CardDescription className="text-white/70">
              Welcome back — sign in to continue
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
                {/* Email */}
                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Email</FormLabel>
                      <FormControl>
                        <div className="relative">
                          <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3 text-white/60">
                            <Mail className="h-4 w-4" />
                          </div>
                          <Input
                            placeholder="superadmin@test.com"
                            {...field}
                            disabled={isLoading}
                            className="h-11 pl-9 bg-white/5 border-white/10 text-white placeholder:text-white/50 focus-visible:ring-primary/60 focus-visible:ring-offset-0 hover:bg-white/7 transition-colors"
                          />
                        </div>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {/* Password */}
                <FormField
                  control={form.control}
                  name="password"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Password</FormLabel>
                      <FormControl>
                        <div className="relative">
                          <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3 text-white/60">
                            <Lock className="h-4 w-4" />
                          </div>
                          <Input
                            type={showPassword ? "text" : "password"}
                            placeholder="password"
                            {...field}
                            disabled={isLoading}
                            className="h-11 pl-9 pr-10 bg-white/5 border-white/10 text-white placeholder:text-white/50 focus-visible:ring-primary/60 focus-visible:ring-offset-0 hover:bg-white/7 transition-colors"
                          />
                          <button
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            className="absolute inset-y-0 right-0 flex items-center pr-3 text-white/60 hover:text-white"
                            aria-label={
                              showPassword ? "Hide password" : "Show password"
                            }
                          >
                            {showPassword ? (
                              <EyeOff className="h-5 w-5" />
                            ) : (
                              <Eye className="h-5 w-5" />
                            )}
                          </button>
                        </div>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {/* Submit */}
                <Button
                  type="submit"
                  className="relative w-full h-11 rounded-lg font-medium text-white transition
                             bg-gradient-to-b from-[#477CFB] to-[#7B5CFA] hover:from-[#5a88ff] hover:to-[#8b6bff]
                             shadow-[0_12px_30px_-12px_#477CFB]">
                  <span className="pointer-events-none absolute inset-0 -z-10 rounded-lg opacity-25 blur-[8px] bg-[conic-gradient(from_180deg_at_50%_50%,#7B5CFA,transparent_25%,#477CFB_50%,transparent_75%,#7B5CFA)]" />
                  {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                  Log in
                </Button>

                {/* Demo note */}
                <div className="text-xs text-white/60 text-center">
                  Demo: superadmin@test.com / password
                </div>
              </form>
            </Form>
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
