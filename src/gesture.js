import { Routes, Route } from "react-router-dom";
import gesture from './gesture.jpg';

function Gesture() {
  return (
    <div>
    <article className="blog-post"> 
    <h2 className="display-5 link-body-emphasis text-center">The civil gesture</h2>
    <div className="col-12 col-md-8 col-lg-6 mx-auto">

    <img src={gesture} className="img-fluid mb-3"></img>
    <p className="text-center">Gerrit van Honthorst, The concert, 1623</p>
     
     <p className="fst-italic" style={{ textAlign: "justify" }}>“It is easy to forget that sophistication is not rare in humans—only quiet.”</p>
<p style={{ textAlign: "justify" }}>From the moment survival stabilized, human attention shifted away from mere
endurance and toward relation. Protection, food, and shelter made social life possible,
but presence made it meaningful. Slowly, and almost imperceptibly, a more complex
question emerged:</p>
<p className="fst-italic" style={{ textAlign: "justify" }}>Who am I in relation to others?</p>
<p style={{ textAlign: "justify" }}>To answer this, humans learned to occupy roles, to recognize status, and to form
bonds. Social life requires orientation. From this orientation, ethics emerged — not as
abstract rules, but as gestures exchanged between people.
This raises a fundamental question:</p>
<p style={{ textAlign: "justify" }}>Where do ethics truly reside? And if a human existed alone, would ethics exist at all?</p>

<p style={{ textAlign: "justify" }}>If a person were to exist entirely in isolation, there would be rhythms to respect, limits to
observe, a body to care for, and an environment to navigate. This is not moral ethics,
but something more elemental — an ontological orientation toward existence itself. A
way of inhabiting life with restraint, attention, and continuity.</p>
<p style={{ textAlign: "justify" }}>Ethics, then, are not invented by society. They are exposed by it.
It is only in the presence of others that inner posture becomes visible. Relation reveals
what solitude contains. And it is here — in the space between people — that the civil
gesture appears.</p>
<p style={{ textAlign: "justify" }}>A civil gesture is often mistaken for politeness. In reality, it is something far more
demanding: attention made visible. It is the pause before speaking. The decision not to
interrupt. The care taken not to impose urgency. The ability to wait, to acknowledge, to
leave space.</p>
<p style={{ textAlign: "justify" }}>These acts are small, often unnoticed, yet they carry disproportionate weight. They
signal not compliance, but orientation — how one situates oneself in relation to another.</p>
<p style={{ textAlign: "justify" }}>The civil gesture does not arise from fear of judgment, nor from a desire to appear
“good.” When it does, it hardens into performance. Courtesy becomes mechanical.
Ethics become aesthetic. What was once alive turns brittle.
True civility emerges elsewhere. It appears when restraint is chosen rather than
enforced. When distance is used as care rather than withdrawal. When generosity is
offered without negotiation. In such moments, the gesture is no longer a role to inhabit,
but a consequence of presence.</p>
<p style={{ textAlign: "justify" }}>This distinction matters, particularly now. In a culture that confuses visibility with value
and expression with authenticity, gestures are easily emptied of meaning. We learn how
to behave, but not how to be. What was once a quiet language of consideration risks
becoming a social costume.</p>
<p style={{ textAlign: "justify" }}>What interests me is not the gesture itself, but what animates it. Because the same
action — silence, warmth, distance, generosity — can either reveal integrity or conceal
its absence. The difference lies not in what is done, but in whether it is lived or
performed.</p>
<p style={{ textAlign: "justify" }}>This brings us to a necessary question:</p>
<p style={{ textAlign: "justify" }}>When do our gestures express presence, and when do they merely perform it?</p>
<p style={{ textAlign: "justify" }}>It is a question that leads inward — and one that cannot be answered without examining
the difference between presence and performance</p> 
<p className="blog-post-meta">Published on April 04, 2026 | by Khaoula
      </p> 
      </div>
     </article>
    </div>
  );
}
  

export default Gesture;