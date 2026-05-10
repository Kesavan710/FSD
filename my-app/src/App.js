import "./App.css";

const issues = [
  { id: 1, title: "Login page crashes", description: "App crashes on invalid email.", status: "Open" },
  { id: 2, title: "Dark mode broken", description: "Dark mode doesn't apply on settings.", status: "Closed" },
  { id: 3, title: "Slow dashboard", description: "Dashboard takes 10s to load.", status: "Open" },
];

function IssueCard({ title, description, status }) {
  return (
    <div className="card">
      <h3>{title}</h3>
      <p>{description}</p>
      <span className={status === "Open" ? "open" : "closed"}>{status}</span>
    </div>
  );
}

export default function App() {
  return (
    <div className="container">
      <h1>Issue Tracker</h1>
      {issues.map(issue => (
        <IssueCard key={issue.id} {...issue} />
      ))}
    </div>
  );
}