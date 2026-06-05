import Section from "../components/Section";
import Badge from "../components/Badge";
import { problemSolutions } from "../data";

export default function ProblemsPage() {
  return (
    <Section>
      <div className="max-w-4xl mx-auto py-20">
        <div className="text-center mb-16">
          <Badge>Problems We Solve</Badge>
          <h1 className="mt-6 text-5xl font-bold">From chaos to clarity.</h1>
          <p className="mt-6 text-xl text-muted-foreground">We understand the pain points of scaling customer operations. Here's how we fix them.</p>
        </div>
        
        <div className="grid gap-10">
          {problemSolutions.map((item, i) => (
            <div key={i} className="p-8 border rounded-2xl bg-card shadow-soft">
              <h3 className="text-2xl font-bold text-red-500 mb-4">The Problem: {item.problem}</h3>
              <div className="h-px bg-border my-6"></div>
              <h4 className="text-xl font-bold text-primary mb-2">The Synafex Solution</h4>
              <p className="text-lg mb-4">{item.solution}</p>
              <div className="bg-green-500/10 text-green-700 p-4 rounded-lg font-medium">Result: {item.result}</div>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}
