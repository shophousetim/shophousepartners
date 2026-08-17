"use client";

import { FormEvent, useState } from "react";

export default function PartnerForm() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

  return (
    <form className="partner-form" onSubmit={handleSubmit}>
      <div className="form-row">
        <label>
          Your Name
          <input name="name" type="text" placeholder="Full name" required />
        </label>
        <label>
          Work Email
          <input name="email" type="email" placeholder="you@company.com" required />
        </label>
      </div>

      <div className="form-row">
        <label>
          Company / Brand
          <input name="company" type="text" placeholder="Brand name" required />
        </label>
        <label>
          Website
          <input name="website" type="url" placeholder="https://" />
        </label>
      </div>

      <div className="form-row">
        <label>
          Partnership Interest
          <select name="type" required defaultValue="">
            <option value="" disabled>Select one</option>
            <option>Strategic Media Partnership</option>
            <option>Podcast / Content Sponsorship</option>
            <option>Event / Experience Partnership</option>
            <option>Founder / Executive Media</option>
            <option>Other</option>
          </select>
        </label>
        <label>
          Monthly Marketing Budget
          <select name="budget" required defaultValue="">
            <option value="" disabled>Select range</option>
            <option>$10K–$25K</option>
            <option>$25K–$50K</option>
            <option>$50K–$100K</option>
            <option>$100K+</option>
          </select>
        </label>
      </div>

      <div className="form-row">
        <label>
          Desired Timeline
          <select name="timeline" required defaultValue="">
            <option value="" disabled>Select timeline</option>
            <option>Immediately</option>
            <option>Within 30 days</option>
            <option>1–3 months</option>
            <option>3+ months</option>
          </select>
        </label>
        <label>
          Are you a decision-maker?
          <select name="decisionMaker" required defaultValue="">
            <option value="" disabled>Select one</option>
            <option>Yes</option>
            <option>No</option>
            <option>Part of the decision team</option>
          </select>
        </label>
      </div>

      <label>
        What are you trying to achieve?
        <textarea
          name="goals"
          rows={5}
          placeholder="Tell us what success looks like for this partnership."
          required
        />
      </label>

      <button className="button primary submit" type="submit">
        Submit Partnership Application
      </button>
      <p className="form-note">
        Submitting an application does not guarantee partnership availability.
      </p>
      {submitted && (
        <div className="form-success" role="status">
          Application captured in the site interface. Before launch, connect this form to your preferred CRM or email workflow so submissions are delivered to your team.
        </div>
      )}
    </form>
  );
}
