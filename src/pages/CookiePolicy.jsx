import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";

const CookiePolicy = () => (
  <div className="min-h-screen bg-background">
    <Navbar />
    <section className="py-24 relative">
      <div className="container mx-auto max-w-4xl">
        <Card className="bg-card/50 backdrop-blur-sm border-border">
          <CardContent className="p-8 md:p-12">
            <h1 className="font-display text-4xl font-bold mb-8">
              Cookie Policy
            </h1>
            <div className="space-y-8 text-muted-foreground text-lg leading-relaxed">
              <p>
                This Cookie Policy explains how we use cookies and similar
                technologies on our website.
              </p>
              <div>
                <h2 className="font-semibold text-xl mb-2 text-foreground">
                  What Are Cookies?
                </h2>
                <p>
                  Cookies are small text files stored on your device to help us
                  improve your experience and analyze site usage.
                </p>
              </div>
              <div>
                <h2 className="font-semibold text-xl mb-2 text-foreground">
                  How We Use Cookies
                </h2>
                <p>
                  We use cookies to remember your preferences, enable certain
                  features, and gather analytics data to improve our services.
                </p>
              </div>
              <div>
                <h2 className="font-semibold text-xl mb-2 text-foreground">
                  Managing Cookies
                </h2>
                <p>
                  You can control or disable cookies through your browser
                  settings. Please note that disabling cookies may affect your
                  experience on our site.
                </p>
              </div>
              <p className="text-muted-foreground mt-8">
                For more information, contact us at{" "}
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

export default CookiePolicy;
