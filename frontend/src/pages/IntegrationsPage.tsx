import Section from "../components/Section";
import Badge from "../components/Badge";

export default function IntegrationsPage() {
  return (
    <Section>
      <div className="max-w-4xl mx-auto text-center py-20">
        <Badge>Integrations</Badge>
        <h1 className="mt-6 text-5xl font-bold bg-gradient-to-r from-gray-900 via-primary to-blue-600 bg-clip-text text-transparent">Connect with your favorite tools.</h1>
        <p className="mt-6 text-xl text-muted-foreground">Seamlessly sync data between Synafex and the platforms your team already uses every day.</p>
        
        <div className="mt-16 grid gap-6 sm:grid-cols-2 md:grid-cols-3">
          {["Shopify", "Salesforce", "HubSpot", "Zapier", "Slack", "Stripe", "Mailchimp", "Zendesk", "Google Sheets"].map(app => (
            <div key={app} className="p-6 border rounded-2xl bg-card hover:shadow-xl hover:-translate-y-1 transition-all">
              <div className="w-12 h-12 rounded-xl bg-muted mx-auto mb-4 flex items-center justify-center font-bold text-xl">{app[0]}</div>
              <h3 className="font-bold">{app}</h3>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}
