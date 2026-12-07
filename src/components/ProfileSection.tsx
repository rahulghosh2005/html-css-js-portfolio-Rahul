import { CAMPUS_ROLES, EXPERIENCE, INTERESTS, SITE, SKILLS } from "@/data/portfolio";

export function ProfileSection() {
  return (
    <section id="profile" className="studio-profile studio-width">
      <div className="profile-intro">
        <h2>About me.</h2>
        <p>
          I’m Rahul, studying Computer Science (AI) with a Finance minor at the University of
          Alberta. I run my clothing brand{" "}
          <a
            href={SITE.yuunmeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-4"
          >
            <strong>yuunme.com</strong>
          </a>
          ,{" "}
          <a
            href={SITE.btrUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-4"
          >
            <strong>Building BTR Events in Calgary, Alberta</strong>
          </a>{" "}
          (a rave event I organize), and{" "}
          <a
            href={SITE.functionUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-4"
          >
            <strong>Building Function in Toronto, Ontario</strong>
          </a>{" "}
          as a founding member of an Eventbrite alternative startup.
        </p>
        <div className="profile-education">
          <span className="meta-label">Education</span>
          <p>
            University of Alberta
            <br />
            <span>
              BSc Computer Science (AI)
              <br />
              Finance minor
            </span>
          </p>
        </div>
      </div>
      <div className="profile-record">
        <h3 className="profile-subhead">Experience</h3>
        {EXPERIENCE.map((item) => (
          <article className="profile-job" key={item.organization}>
            <p className="meta-label">{item.period}</p>
            <div>
              <h4>{item.organization}</h4>
              <p>{item.role}</p>
              <p className="job-detail">{item.detail}</p>
            </div>
          </article>
        ))}
        <div className="profile-skills">
          {SKILLS.map((group) => (
            <div key={group.group}>
              <h3 className="meta-label">{group.group}</h3>
              <p>{group.items.join(" / ")}</p>
            </div>
          ))}
        </div>
        <div className="profile-community">
          <h3 className="meta-label">Around campus</h3>
          {CAMPUS_ROLES.map((item) => (
            <p key={item.org}>
              {item.role} · {item.org}
            </p>
          ))}
        </div>
        <p className="profile-interests">
          <span className="meta-label">Into right now</span>
          <br />
          {INTERESTS.join(" · ")}
        </p>
      </div>
    </section>
  );
}
