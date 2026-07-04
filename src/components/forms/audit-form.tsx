"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { Search } from "lucide-react";

/**
 * AuditForm — Compact URL + email form for free SEO audit requests.
 * Client component because it manages form state.
 * Submission is currently simulated (placeholder).
 */
export function AuditForm() {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    url: "",
    email: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  function validate(): boolean {
    const newErrors: Record<string, string> = {};
    if (!formData.url.trim()) {
      newErrors.url = "URL is required";
    } else if (
      !/^https?:\/\/.+\..+/.test(formData.url) &&
      !/^.+\..+$/.test(formData.url)
    ) {
      newErrors.url = "Enter a valid URL";
    }
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Invalid email address";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    // Placeholder — simulate audit request
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setIsSubmitting(false);

    toast({
      title: "Audit Request Received!",
      description:
        "We'll analyze your site and send the report to your email within 24 hours.",
    });

    setFormData({ url: "", email: "" });
    setErrors({});
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4" noValidate>
      {/* URL */}
      <div className="space-y-2">
        <Label htmlFor="audit-url">Website URL *</Label>
        <Input
          id="audit-url"
          type="url"
          placeholder="https://example.com"
          value={formData.url}
          onChange={(e) =>
            setFormData((prev) => ({ ...prev, url: e.target.value }))
          }
          aria-invalid={!!errors.url}
          className="focus-visible:ring-brand-500"
        />
        {errors.url && (
          <p className="text-sm text-destructive">{errors.url}</p>
        )}
      </div>

      {/* Email */}
      <div className="space-y-2">
        <Label htmlFor="audit-email">Email Address *</Label>
        <Input
          id="audit-email"
          type="email"
          placeholder="you@company.com"
          value={formData.email}
          onChange={(e) =>
            setFormData((prev) => ({ ...prev, email: e.target.value }))
          }
          aria-invalid={!!errors.email}
          className="focus-visible:ring-brand-500"
        />
        {errors.email && (
          <p className="text-sm text-destructive">{errors.email}</p>
        )}
      </div>

      <Button
        type="submit"
        className="w-full bg-brand-600 hover:bg-brand-700"
        disabled={isSubmitting}
      >
        <Search className="mr-2 h-4 w-4" />
        {isSubmitting ? "Analyzing..." : "Get Free Audit"}
      </Button>
    </form>
  );
}
