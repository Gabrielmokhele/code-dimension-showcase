import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";

const TermsOfService = () => (
  <div className="min-h-screen bg-background">
    <Navbar />
    <section className="py-24 relative">
      <div className="container mx-auto max-w-4xl">
        <Card className="bg-card/50 backdrop-blur-sm border-border">
          <CardContent className="p-8 md:p-12">
            <h1 className="font-display text-4xl font-bold mb-8">
              Terms of Service
            </h1>
            <div className="space-y-8 text-muted-foreground text-lg leading-relaxed">
              <p>
                These Terms of Service govern your use of our website and
                services. By accessing or using our platform, you agree to these
                terms.
              </p>
              <div>
                <h2 className="font-semibold text-xl mb-2 text-foreground">
                  Use of Service
                </h2>
                <p>
                  You agree to use our services only for lawful purposes and in
                  accordance with these terms. You are responsible for your use
                  of the platform.
                </p>
              </div>
              <div>
                <h2 className="font-semibold text-xl mb-2 text-foreground">
                  Intellectual Property
                </h2>
                <p>
                  All content and materials on this site are the property of
                  CodeDimension or its licensors. You may not use, copy, or
                  distribute any content without permission.
                </p>
              </div>
              <div>
                <h2 className="font-semibold text-xl mb-2 text-foreground">
                  Limitation of Liability
                </h2>
                <p>
                  We are not liable for any damages resulting from your use of
                  our services. Use the platform at your own risk.
                </p>
              </div>
              <p className="text-muted-foreground mt-8">
                For questions, contact us at{" "}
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

export default TermsOfService;
