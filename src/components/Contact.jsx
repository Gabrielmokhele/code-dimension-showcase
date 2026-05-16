import { Mail, Phone, MapPin, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import emailjs from "@emailjs/browser";

const Contact = () => {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

    const formData = {
      first_name: e.target.firstName.value,
      last_name: e.target.lastName.value,
      from_email: e.target.email.value,
      company: e.target.company.value,
      service: "Website HomePage Contact Form",
      message: e.target.message.value,
    };

    // Send email using EmailJS
    emailjs
      .send(serviceId, templateId, formData, publicKey)
      .then((response) => {
        console.log("Email sent successfully!", response.status, response.text);
        setIsSubmitting(false);
        toast({
          title: "Message sent!",
          description: "We'll get back to you as soon as possible.",
        });
        e.target.reset();
      })
      .catch((error) => {
        console.error("Failed to send email:", error);
        setIsSubmitting(false);
        toast({
          title: "Error",
          description:
            "Failed to send message. Please try again or email us directly.",
          variant: "destructive",
        });
      });
  };

  return (
    <section id="contact" className="py-24 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-background via-card/20 to-background" />

      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16">
          {/* Left Content */}
          <div className="space-y-8">
            <div>
              <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">
                Get in Touch
              </h2>
              <p className="text-muted-foreground text-lg">
                Ready to transform your ideas into reality? Let's start a
                conversation.
              </p>
            </div>

            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Mail className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <div className="text-sm text-muted-foreground">Email</div>
                  <a
                    href="mailto:hello@codedimension.com"
                    className="text-foreground hover:text-primary transition-colors"
                  >
                    hello@codedimension.site
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Phone className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <div className="text-sm text-muted-foreground">Phone</div>
                  <a
                    href="tel:+27632815237"
                    className="text-foreground hover:text-primary transition-colors"
                  >
                    (+27) 63 281 5237
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                  <MapPin className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <div className="text-sm text-muted-foreground">Location</div>
                  <span className="text-foreground">
                    Pretoria, South Africa
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Content - Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Names */}
            <div className="grid sm:grid-cols-2 gap-4">
              <Input name="firstName" placeholder="First Name" required />
              <Input name="lastName" placeholder="Last Name" required />
            </div>

            {/* Email + Company */}
            <div className="grid sm:grid-cols-2 gap-4">
              <Input name="email" type="email" placeholder="Email" required />
              <Input name="company" placeholder="Company (optional)" />
            </div>

            {/* Message */}
            <Textarea
              name="message"
              rows={5}
              placeholder="Tell us about your project..."
              required
            />

            <Button type="submit" disabled={isSubmitting} className="w-full">
              {isSubmitting ? (
                "Sending..."
              ) : (
                <>
                  Send Message
                  <Send className="ml-2 h-4 w-4" />
                </>
              )}
            </Button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
