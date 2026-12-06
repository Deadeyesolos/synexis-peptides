/**
 * Retatrutide human-dosing block.
 *
 * JARROD'S DECISION.
 * This block conflicts with the site's research-use-only stance
 * (see research-policy.html) and with Australian rules on advertising
 * prescription-only medicines. It is not part of the catalogue copy.
 *
 * Remove it in one step: delete the <script src="retatrutide-human-dosing.js">
 * tag in retatrutide-guide.html. Or set ENABLED to false below.
 */
(function () {
  var ENABLED = true;
  if (!ENABLED) return;

  var mount = document.getElementById('human-dosing-mount');
  if (!mount) return;

  mount.innerHTML = [
    '<section class="guide-section human-dosing-block" id="trial-dosing" data-removable="human-dosing">',
    '  <div class="decision-banner" role="note">',
    '    <strong>Separate block — Jarrod’s decision.</strong>',
    '    This section is the only human-dosing content on the page. It summarises doses administered in a published trial. It is not a Synexis protocol and it is not an instruction to administer this vial. Delete <code>retatrutide-human-dosing.js</code> (one script tag in the guide) or set <code>ENABLED</code> to false in that file to remove it.',
    '  </div>',
    '  <h2><i class="fas fa-syringe"></i> Doses used in a published trial</h2>',
    '  <p class="section-intro">Jastreboff and colleagues gave retatrutide as a once-weekly subcutaneous injection for 48 weeks. Assigned maintenance doses were 1 mg, 4 mg, 8 mg, and 12 mg. Arms at 4 mg or higher started at 2 mg or 4 mg and then increased every 4 weeks for up to 12 weeks. The 1 mg arm was not escalated. The published methods state the route as subcutaneous and do not name a body site. Unit equivalents below are concentration maths for a Synexis 10 mg vial only. A 12 mg amount is more peptide than one 10 mg vial contains.</p>',
    '  <div class="dose-grid">',
    '    <article class="dose-tile">',
    '      <h3>1 mg</h3>',
    '      <p class="dose-range">Studied weekly dose, no escalation</p>',
    '      <ul>',
    '        <li>Mixed with 2 mL (5 mg/mL): 0.20 mL = <strong>20 units</strong></li>',
    '        <li>Mixed with 1 mL (10 mg/mL): 0.10 mL = <strong>10 units</strong></li>',
    '      </ul>',
    '    </article>',
    '    <article class="dose-tile">',
    '      <h3>2 mg and 4 mg</h3>',
    '      <p class="dose-range">Starting doses; 4 mg was also a maintenance arm</p>',
    '      <ul>',
    '        <li>2 mg at 5 mg/mL: 0.40 mL = <strong>40 units</strong>. At 10 mg/mL: 0.20 mL = <strong>20 units</strong>.</li>',
    '        <li>4 mg at 5 mg/mL: 0.80 mL = <strong>80 units</strong>. At 10 mg/mL: 0.40 mL = <strong>40 units</strong>.</li>',
    '      </ul>',
    '    </article>',
    '    <article class="dose-tile">',
    '      <h3>8 mg and 12 mg</h3>',
    '      <p class="dose-range">Higher maintenance arms in the same trial</p>',
    '      <ul>',
    '        <li>8 mg at 5 mg/mL: 1.60 mL = <strong>160 units</strong>, more than one U100 syringe. At 10 mg/mL: 0.80 mL = <strong>80 units</strong>.</li>',
    '        <li>12 mg is 12 mg of peptide. One 10 mg vial cannot supply it. The volume maths (2.40 mL / 240 units at 5 mg/mL, or 1.20 mL / 120 units at 10 mg/mL) is shown only so it is not confused with the 10 mg vial.</li>',
    '      </ul>',
    '    </article>',
    '  </div>',
    '  <p class="note-line">Route and schedule, as reported: subcutaneous, once weekly. Escalation, where used, was every 4 weeks. Source: <a href="https://pubmed.ncbi.nlm.nih.gov/37366315/" target="_blank" rel="noopener noreferrer">Jastreboff et al., N Engl J Med. 2023;389(6):514-526</a> (NCT04881760).</p>',
    '</section>'
  ].join('\n');
})();
