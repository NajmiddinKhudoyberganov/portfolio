import Image from "next/image";
import { profile } from "../data/profile";

export default function Hero() {
  const response = {
    role: profile.role,
    stack: [...profile.skills.Backend.slice(0, 2), profile.skills.Databases[0]],
  };

  return (
    <section id="top" className="hero-band">
      <div className="container hero">
        <div>
          <h1>{profile.name}</h1>
          <p>{profile.intro}</p>
          <div className="actions">
            <a className="button" href="#contact">Contact me</a>
            <a className="button ghost" href={profile.contacts.github}>GitHub</a>
          </div>
        </div>

        <div className="portrait">
          <Image src="/me.jpg" alt={profile.name} width={420} height={420} priority />
          <div className="response">
            <div className="response-head">
              <span>GET /najmiddin</span>
              <span className="status">200 OK</span>
            </div>
            <pre>{JSON.stringify(response, null, 2)}</pre>
          </div>
        </div>
      </div>
    </section>
  );
}
