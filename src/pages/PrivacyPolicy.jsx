import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";

const PrivacyPolicy = () => (
  <div className="min-h-screen bg-background">
    <Navbar />
    <section className="py-24 relative">
      <div className="container mx-auto max-w-4xl">
        <Card className="bg-card/50 backdrop-blur-sm border-border">
          <CardContent className="p-8 md:p-12">
            <h1 className="font-display text-4xl font-bold mb-8">
              Privacy Policy
            </h1>
            <div className="space-y-8 text-muted-foreground text-lg leading-relaxed">
              <p>
                This Privacy Policy explains how we collect, use, and protect
                your information when you use our website and services. Please
                review this policy carefully.
              </p>
              <div>
                <h2 className="font-semibold text-xl mb-2 text-foreground">
                  Information Collection
                </h2>
                <p>
                  We collect information you provide directly to us, such as
                  when you contact us or use our services. We may also collect
                  information automatically through cookies and analytics tools.
                </p>
              </div>
              <div>
                <h2 className="font-semibold text-xl mb-2 text-foreground">
                  Use of Information
                </h2>
                <p>
                  We use your information to provide, maintain, and improve our
                  services, communicate with you, and ensure the security of our
                  platform.
                </p>
              </div>
              <div>
                <h2 className="font-semibold text-xl mb-2 text-foreground">
                  Your Rights
                </h2>
                <p>
                  You have the right to access, update, or delete your personal
                  information. Contact us if you have any questions or requests
                  regarding your data.
                </p>
              </div>
              <p className="text-muted-foreground mt-8">
                For more details, please contact us at{" "}
                <a
                  href="mailto:hello@codedimension.site"
                  className="underline hover:text-primary"
                >
                  hello@codedimension.site
                </a>
                .
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
    <Footer />
  </div>
);

export default PrivacyPolicy;
