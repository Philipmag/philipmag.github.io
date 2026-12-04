import { ShieldCheck, MessageSquare, Phone } from "lucide-react";
import { SITE_ASSETS } from "@/lib/siteAssets";

/** Teaching examples, never testimonials, analyzer output, or live activity. */
export default function SafetyPracticePanel() {
  return (
    <div className="practice-panel">
      <div className="practice-heading">
        <span className="practice-mark" aria-hidden="true">
          <ShieldCheck size={20} strokeWidth={1.5} />
        </span>
        <div>
          <p>Safer habits start here</p>
          <span>A practice example, not a live check</span>
        </div>
      </div>
      <figure className="scene practice-scene">
        <img
          src={SITE_ASSETS.hero}
          alt="An older adult and a friendly guide looking at a tablet together at a café table"
          width="1400"
          height="933"
          fetchPriority="high"
          loading="eager"
          decoding="async"
        />
        <div className="practice-cards" aria-label="Example safety steps">
          <div className="safety-card safety-card-message">
            <p className="safety-card-label">
              <MessageSquare size={18} strokeWidth={1.5} aria-hidden="true" />
              Example message
            </p>
            <p>“Your account closes today. Click here to verify.”</p>
            <span className="example-warning">
              Urgency is a reason to pause
            </span>
          </div>
          <div className="safety-card safety-card-check">
            <span className="step-tab" aria-hidden="true">
              01
            </span>
            <div>
              <h3>Pause before you click</h3>
              <p>Don’t use a link just because a message feels urgent.</p>
            </div>
          </div>
          <div className="safety-card safety-card-verify">
            <span className="step-tab" aria-hidden="true">
              02
            </span>
            <div>
              <h3>Check another way</h3>
              <p>
                <Phone size={16} strokeWidth={1.5} aria-hidden="true" />
                Use a phone number you already trust.
              </p>
            </div>
          </div>
        </div>
        <figcaption>
          Illustrative AI-generated scene, not a documented participant
        </figcaption>
      </figure>
    </div>
  );
}
