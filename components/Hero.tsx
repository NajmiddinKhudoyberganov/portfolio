import { profile } from "../data/profile";

export default function Hero() {
  const response = {
    name: profile.name,
    role: profile.role,
    stack: [
      ...profile.skills.Languages,
      ...profile.skills.Frameworks,
      ...profile.skills.Databases,
    ],
    degree: profile.education[0].degree,
  };

  return (
    <section id="top" className="container hero">
      <div>
        <h1>{profile.name}</h1>
        <p>{profile.intro}</p>
      </div>

      <div className="response">
        <div className="response-head">
          <span>GET /najmiddin</span>
          <span className="status">200 OK</span>
        </div>
        <pre>{JSON.stringify(response, null, 2)}</pre>
      </div>
    </section>
  );
}