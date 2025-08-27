import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const Terms = () => {
  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <div className="mb-8 text-center">
            <h1 className="text-3xl font-bold mb-2">Terms of Service</h1>
            <p className="text-muted-foreground">Last updated: January 2024</p>
          </div>

          <Card>
            <CardContent className="p-8 space-y-8">
              <section>
                <h2 className="text-2xl font-semibold mb-4">1. Acceptance of Terms</h2>
                <p className="text-muted-foreground leading-relaxed">
                  By accessing and using Tech Online, you accept and agree to be bound by the terms and provision of this agreement. 
                  If you do not agree to abide by the above, please do not use this service.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold mb-4">2. Course Access and Usage</h2>
                <div className="space-y-4 text-muted-foreground">
                  <p>When you enroll in a course, you get:</p>
                  <ul className="list-disc pl-6 space-y-2">
                    <li>Lifetime access to course content</li>
                    <li>Access on mobile and desktop</li>
                    <li>Certificate of completion</li>
                    <li>Direct messaging with instructors</li>
                  </ul>
                  <p>
                    You may not share your account credentials or course content with others. 
                    Course content is for personal use only and may not be redistributed.
                  </p>
                </div>
              </section>

              <section>
                <h2 className="text-2xl font-semibold mb-4">3. Payment and Refunds</h2>
                <div className="space-y-4 text-muted-foreground">
                  <p>
                    All course purchases are processed securely through our payment partners. 
                    We offer a 30-day money-back guarantee for all courses.
                  </p>
                  <p>
                    Refund requests must be submitted within 30 days of purchase. 
                    Refunds will be processed to the original payment method within 5-10 business days.
                  </p>
                </div>
              </section>

              <section>
                <h2 className="text-2xl font-semibold mb-4">4. User Conduct</h2>
                <div className="space-y-4 text-muted-foreground">
                  <p>Users agree not to:</p>
                  <ul className="list-disc pl-6 space-y-2">
                    <li>Violate any laws or regulations</li>
                    <li>Share inappropriate or offensive content</li>
                    <li>Attempt to gain unauthorized access to our systems</li>
                    <li>Use the platform for commercial purposes without permission</li>
                    <li>Harass or abuse other users or instructors</li>
                  </ul>
                </div>
              </section>

              <section>
                <h2 className="text-2xl font-semibold mb-4">5. Intellectual Property</h2>
                <p className="text-muted-foreground leading-relaxed">
                  All course content, including videos, text, images, and other materials, are protected by copyright and other intellectual property laws. 
                  Users may not copy, distribute, or create derivative works from our content without explicit permission.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold mb-4">6. Privacy Policy</h2>
                <p className="text-muted-foreground leading-relaxed">
                  Your privacy is important to us. Please review our Privacy Policy, which also governs your use of the Service, 
                  to understand our practices.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold mb-4">7. Limitation of Liability</h2>
                <p className="text-muted-foreground leading-relaxed">
                  Tech Online shall not be liable for any indirect, incidental, special, consequential, or punitive damages, 
                  or any loss of profits or revenues, whether incurred directly or indirectly.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold mb-4">8. Changes to Terms</h2>
                <p className="text-muted-foreground leading-relaxed">
                  We reserve the right to modify these terms at any time. We will notify users of any significant changes 
                  via email or through our platform. Continued use of the service constitutes acceptance of the modified terms.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold mb-4">9. Contact Information</h2>
                <div className="text-muted-foreground">
                  <p>If you have any questions about these Terms of Service, please contact us:</p>
                  <ul className="mt-4 space-y-2">
                    <li>Email: support@techonline.com</li>
                    <li>Phone: +1 (555) 123-4567</li>
                    <li>Address: 123 Learning Street, Education City, EC 12345</li>
                  </ul>
                </div>
              </section>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Terms;