import type { Metadata } from "next";
import {
  ArrowUpRight,
  CodeXml,
  GraduationCap,
  Mail,
  UserRound,
  UsersRound,
} from "lucide-react";
import { collaborationAreas, contactChannels } from "@/data/contact";
import { site } from "@/data/site";
import EnquiryForm from "./EnquiryForm";

export const metadata: Metadata = { title: "Contact" };

export default function Contact() {
  return (
    <>
      <header className="contact-hero">
        <div className="container contact-hero-inner">
          <div>
            <p className="eyebrow">Contact</p>
            <h1>
              Let&apos;s Connect.
              <br />
              Let&apos;s Collaborate.
            </h1>
            <p>
              I welcome academic enquiries, questions from students, and
              conversations about projects that connect universities with
              industry.
            </p>
          </div>
          <div className="contact-orbit" aria-hidden="true">
            <div className="orbit-ring" />
            <span className="orbit-center">
              <UserRound size={25} />
            </span>
            <span className="orbit-node orbit-academic">
              <GraduationCap size={17} />
            </span>
            <span className="orbit-node orbit-collaboration">
              <UsersRound size={17} />
            </span>
            <span className="orbit-node orbit-email">
              <Mail size={17} />
            </span>
            <span className="orbit-node orbit-technology">
              <CodeXml size={17} />
            </span>
          </div>
        </div>
      </header>

      <section className="contact-section contact-enquiry" aria-labelledby="enquiry">
        <div className="container contact-enquiry-layout">
          <div>
            <h2 id="enquiry">Send an enquiry</h2>
            <p>For academic opportunities, student questions, industry partnerships, and technical advisory.</p>
          </div>
          <EnquiryForm topics={collaborationAreas.map(({ title, enquiryType }) => enquiryType ?? title).concat("Other")} />
        </div>
      </section>

      <section className="contact-section" aria-labelledby="collaboration">
        <div className="container">
          <h2 id="collaboration">Areas of Collaboration</h2>
          <div className="contact-opportunity-grid">
            {collaborationAreas.map(({ title, description, icon: Icon }) => (
              <article key={title}>
                <Icon size={19} aria-hidden="true" />
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        className="contact-section contact-online"
        aria-labelledby="contact-channels"
      >
        <div className="container">
          <h2 id="contact-channels">Find Me Online</h2>
          <div className="contact-channel-grid">
            {contactChannels
              .filter(({ href }) => href)
              .map(({ name, href, description, icon: Icon }) => (
                <a
                  className="contact-channel"
                  key={name}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Icon size={20} aria-hidden="true" />
                  <strong>
                    {name}
                    <ArrowUpRight size={13} aria-hidden="true" />
                  </strong>
                  <span>{description}</span>
                </a>
              ))}
          </div>
          <p className="contact-location">
            Based in {site.location} · Open to academic collaboration worldwide
          </p>
        </div>
      </section>

      <div className="contact-signoff">
        <p>{site.tagline}</p>
      </div>
    </>
  );
}
