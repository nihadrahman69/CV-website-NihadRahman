import type { ReactNode } from 'react';
import formalPhoto from '../../assets/nihad formal pic.jpg';
import { cvReference as cv } from '../../data/cvReference';

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mt-3">
      <h2 className="border-b border-slate-700 pb-1 text-[13px] font-bold uppercase leading-tight text-slate-800">
        {title}
      </h2>
      <div className="mt-1.5">{children}</div>
    </section>
  );
}

const bodyText = 'text-[11px] leading-[1.35] text-slate-800';

function CVDocument() {
  return (
    <article className="cv-document mx-auto max-w-[740px] bg-white px-8 py-7 text-slate-900 shadow-sm print:mx-0 print:max-w-none print:px-[18mm] print:py-[14mm] print:shadow-none" style={{ fontFamily: "Arial, Helvetica, sans-serif" }} lang="en">
      <header className="flex items-start justify-between gap-5">
        <div className="min-w-0 flex-1">
          <h1 className="text-[22px] font-bold leading-tight text-slate-800">{cv.name}</h1>
          <p className="mt-1 text-[10px] leading-[1.35] text-slate-700">
            <a href={`mailto:${cv.email}`} className="text-blue-800 underline">{cv.email}</a>
            {'  |  '}
            {cv.phones.map((phone, index) => <span key={phone}>{index > 0 ? '  |  ' : ''}<a href={`tel:${phone}`} className="text-blue-800 underline">{phone}</a></span>)}
          </p>
          <p className="text-[10px] leading-[1.35] text-slate-800">{cv.address}</p>
          <p className="text-[10px] leading-[1.35]">
            <a href={cv.linkedin} target="_blank" rel="noreferrer" className="text-blue-800 underline">LinkedIn</a>
          </p>
          <p className="mt-2 text-[9px] leading-[1.3] text-slate-800">{cv.availability}</p>
          <p className={`mt-1 ${bodyText}`}>{cv.summary}</p>
        </div>
        <img src={formalPhoto} alt="Formal portrait of Nihad Rahman Rawdra" className="h-[90px] w-[68px] shrink-0 object-cover" />
      </header>

      <Section title="Education">
        <div className="space-y-1">
          {cv.education.map((item) => (
            <div key={item.degree} className="flex items-start justify-between gap-3">
              <div><h3 className="text-[11px] font-bold leading-[1.3] text-slate-900">{item.degree}</h3><p className="text-[10px] leading-[1.3] text-slate-600">{item.institution}</p></div>
              <span className="shrink-0 text-[10px] text-slate-600">{item.year}</span>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Experience">
        <div className="space-y-2">
          {cv.experience.map((item) => (
            <div key={item.position}>
              <div className="flex items-baseline justify-between gap-3"><h3 className="text-[11px] font-bold text-slate-900">{item.position}{item.organization ? ` — ${item.organization}` : ''}</h3><span className="shrink-0 text-[10px] text-slate-600">{item.duration}</span></div>
              <ul className="mt-0.5 list-disc space-y-0 pl-4">
                {item.responsibilities.map((responsibility) => <li key={responsibility} className={bodyText}>{responsibility}</li>)}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Projects">
        <h3 className="text-[11px] font-bold text-slate-900">{cv.project.name}</h3>
        <p className={bodyText}>{cv.project.description}</p>
        <a href={cv.project.url} target="_blank" rel="noreferrer" className="text-[10px] text-blue-800 underline">GitHub</a>
      </Section>

      <Section title="Skills">
        <div className="space-y-0.5">
          {cv.skills.map((skill) => <p key={skill.label} className={bodyText}><strong>{skill.label}:</strong> {skill.value}</p>)}
        </div>
      </Section>

      <Section title="Languages"><p className={bodyText}>{cv.languages}</p></Section>

      <Section title="Certificates & Awards">
        <div className="space-y-1">
          {cv.certificates.map((certificate) => <div key={certificate.title} className="flex items-start justify-between gap-3"><div><h3 className="text-[11px] font-bold text-slate-900">{certificate.title}</h3><a href={certificate.url} target="_blank" rel="noreferrer" className="text-[10px] text-blue-800 underline">{certificate.label}</a></div><span className="shrink-0 text-[10px] text-slate-600">{certificate.issuer}</span></div>)}
        </div>
      </Section>

      <Section title="Extra Curricular Activities and Hobbies">
        <ul className="list-disc space-y-0 pl-4">{cv.extracurriculars.map((activity) => <li key={activity} className={bodyText}>{activity}</li>)}</ul>
      </Section>
    </article>
  );
}

export default CVDocument;
