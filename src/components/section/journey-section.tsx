import { DATA } from "@/data/resume";
import Image from "next/image";
import Link from "next/link";

function JourneyMark({ logoUrl, monogram }: { logoUrl: string; monogram: string }) {
  return (
    <span className="journey-mark" aria-hidden="true">
      {logoUrl ? <Image src={logoUrl} alt="" width={38} height={38} unoptimized /> : monogram}
    </span>
  );
}

export default function JourneySection() {
  return (
    <section id="experience" tabIndex={-1} className="journey-section scroll-reveal" aria-labelledby="journey-heading">
      <div className="journey-intro">
        <p className="intro-eyebrow">Experience</p>
        <h2 id="journey-heading">Cybersecurity, product building, and community.</h2>
        <p className="mt-4 max-w-xl text-pretty text-base leading-relaxed text-muted-foreground">
          At UIN Malang, I’ve worked on tools for campus security and helped students get started in cybersecurity. Through Velkira, I’ve applied that same practical approach to customer support.
        </p>
      </div>
      <div className="journey-columns">
        <div id="education" className="journey-column">
          <h3>Education</h3>
          <ol className="journey-list">
            {DATA.education.map((item, index) => (
              <li className="journey-item" key={item.school}>
                <span className="journey-node" aria-hidden="true">{index + 1}</span>
                <div className="journey-entry">
                  <div className="journey-entry-top">
                    <div className="journey-identity">
                      <JourneyMark logoUrl={item.logoUrl} monogram={item.monogram} />
                      {item.href ? <Link href={item.href} target="_blank" rel="noopener noreferrer">{item.school}</Link> : <strong>{item.school}</strong>}
                    </div>
                    <span className="journey-date">{item.start} – {item.end}</span>
                  </div>
                  <p className="journey-role">{item.degree}</p>
                  <p className="journey-description">{item.description}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
        <div className="journey-column">
          <h3>Work &amp; community</h3>
          <ol className="journey-list">
            {DATA.work.map((item, index) => (
              <li className="journey-item" key={item.company}>
                <span className="journey-node" aria-hidden="true">{index + 1}</span>
                <div className="journey-entry">
                  <div className="journey-entry-top">
                    <div className="journey-identity">
                      <JourneyMark logoUrl={item.logoUrl} monogram={item.monogram} />
                      <strong>{item.company}</strong>
                    </div>
                    <span className="journey-date">{item.start} – {item.end}</span>
                  </div>
                  <p className="journey-role">{item.title}</p>
                  <p className="journey-description">{item.description}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
