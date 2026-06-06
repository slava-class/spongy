---
theme: default
title: Solar Sponge - Australia's Home Battery Flywheel
info: |
  Solar Sponge hackathon pitch deck.
  A Slidev artifact generated for a concise judging-room pitch.
class: solar-sponge
drawings:
  persist: false
transition: slide-left
mdc: true
fonts:
  sans: Inter
  mono: JetBrains Mono
layout: cover
---

<div class="cover-grid">
  <div>
    <p class="kicker">SOLAR SPONGE</p>
    <h1>Australia's home battery flywheel.</h1>
    <p class="lede">Turn solar surplus into home storage capacity.</p>
    <div class="tag-row">
      <span>Reverse demand response</span>
      <span>Spongy Autopilot</span>
      <span>Storage Balance</span>
    </div>
  </div>
  <div class="hero-card suburb-card">
    <div class="sun"></div>
    <div class="grid-line line-a"></div>
    <div class="grid-line line-b"></div>
    <div class="homes">
      <div class="home"><span></span></div>
      <div class="home large"><span></span></div>
      <div class="home"><span></span></div>
    </div>
    <div class="flow-pill">midday solar -> useful home load -> storage capacity</div>
  </div>
</div>

::notes::
Solar Sponge is Australia's home battery flywheel. When the grid has too much midday solar, we send it into useful household loads and turn verified responses into locked energy-upgrade credits.
::

---
layout: default
---

<section class="two-col">
  <div>
    <p class="kicker">PROBLEM</p>
    <h2>Too much clean energy at the wrong time.</h2>
    <p class="big-copy">Rooftop solar floods the grid around midday. The same homes still drive expensive evening peaks.</p>
    <div class="callout">The problem is not solar. It is household coordination.</div>
  </div>
  <div class="duck-card">
    <div class="axis-label top">midday surplus</div>
    <div class="axis-label bottom">evening peak</div>
    <svg viewBox="0 0 520 340" aria-label="Solar surplus and evening peak chart">
      <path class="chart-grid" d="M40 70 H490 M40 150 H490 M40 230 H490 M90 35 V290 M220 35 V290 M350 35 V290 M470 35 V290" />
      <path class="solar-area" d="M45 205 C105 170 150 70 220 55 C285 42 340 90 390 160 C430 215 470 230 500 220 L500 290 L45 290 Z" />
      <path class="demand-line" d="M45 165 C110 155 165 155 210 188 C260 225 318 230 365 175 C410 118 455 105 500 130" />
      <circle class="hot-dot" cx="222" cy="58" r="9" />
      <circle class="peak-dot" cx="430" cy="116" r="9" />
    </svg>
  </div>
</section>

::notes::
Australia increasingly has clean energy arriving when households are not ready to use it. That creates curtailment, negative-price pressure, local network stress, and evening peaks. Solar Sponge solves coordination inside the home.
::

---
layout: default
---

<p class="kicker">INSIGHT</p>
<h2>Reverse demand response.</h2>
<p class="big-copy narrow">Old demand response pays homes to use less during peaks. Solar Sponge rewards homes for using or storing more useful energy during surplus.</p>

<div class="compare-grid">
  <div class="compare-card old">
    <span class="label">Traditional DR</span>
    <h3>Use less</h3>
    <p>Peak event. Curtail comfort or activity.</p>
    <div class="arrow down">peak pressure</div>
  </div>
  <div class="compare-card new">
    <span class="label">Solar Sponge</span>
    <h3>Use or store useful load</h3>
    <p>Surplus event. Heat water, charge EVs, pre-cool, fill batteries.</p>
    <div class="arrow up">clean surplus</div>
  </div>
</div>

<div class="bottom-line">We shift useful demand, not wasteful consumption.</div>

::notes::
This is the core innovation. We are not asking people to waste power. We are moving useful work into the cleanest and cheapest window.
::

---
layout: default
---

<section class="phone-slide">
  <div>
    <p class="kicker">PRODUCT</p>
    <h2>Meet Spongy.</h2>
    <p class="big-copy">The household assistant that negotiates between the home, the grid, and the cheapest clean-energy window.</p>
    <div class="claim-stack">
      <span>Set outcomes once</span>
      <span>Approve discretionary loads</span>
      <span>Let safe standing opt-ins run</span>
    </div>
  </div>
  <div class="phone">
    <div class="phone-top">Spongy</div>
    <div class="message">
      <strong>Solar is spilling from 12:10-1:05.</strong>
      <span>Run dishwasher now?</span>
      <em>Earn $0.80 Storage Balance.</em>
    </div>
    <div class="phone-actions">
      <button>Run now</button>
      <button class="secondary">Not today</button>
    </div>
  </div>
</section>

::notes::
Spongy is the customer-facing autopilot. It prompts for discretionary actions, but for standing opt-ins it just works inside guardrails the customer set once.
::

---
layout: default
---

<p class="kicker">TRUST MODEL</p>
<h2>Opt-in where it matters. Automatic where it is safe.</h2>

<div class="trust-grid">
  <div class="trust-card manual">
    <span class="icon">?</span>
    <h3>Manual opt-in</h3>
    <p>Washer, dryer, dishwasher, discretionary loads.</p>
    <small>Prompt first when convenience matters.</small>
  </div>
  <div class="trust-card standing">
    <span class="icon">A</span>
    <h3>Standing opt-in</h3>
    <p>Hot water, HVAC, EV charging, pool pumps, batteries.</p>
    <small>Runs inside household rules.</small>
  </div>
  <div class="trust-card never">
    <span class="icon">!</span>
    <h3>Never touch</h3>
    <p>Excluded devices, comfort lockouts, medical and life-support needs.</p>
    <small>Customer and safety constraints win.</small>
  </div>
</div>

<div class="bottom-line">The AI does not just control the home. It negotiates.</div>

::notes::
This slide makes the product credible and safe. Manual where human context matters, automatic where rules make it safe, and explicit never-touch zones.
::

---
layout: default
---

<section class="two-col">
  <div>
    <p class="kicker">PRACTICALITY</p>
    <h2>The Home Kit makes each house controllable safely.</h2>
    <p class="big-copy">We do not expect households to figure out which plug, charger, relay or battery controller is safe. Solar Sponge does that work for them.</p>
  </div>
  <div class="ladder">
    <div><span>1</span><strong>Safe plug-in loads</strong><p>AU-compliant smart plugs for selected simple loads.</p></div>
    <div><span>2</span><strong>Smart-device APIs</strong><p>EV chargers, vehicles, inverters, tariffs and HVAC where supported.</p></div>
    <div><span>3</span><strong>Certified big-load paths</strong><p>Electrician, OEM or partner-installed controls for hot water, pool pumps, batteries and hardwired systems.</p></div>
  </div>
</section>

::notes::
The hardware story is practicality, not gadget hype. Smart plugs are only for safe plug-in loads. Bigger loads use certified API, electrician or partner-installed paths.
::

---
layout: default
---

<p class="kicker">FLYWHEEL</p>
<h2>Every verified event builds Storage Balance.</h2>

<div class="flywheel">
  <div class="fly-node surplus">Surplus solar event</div>
  <div class="fly-node load">Useful household load</div>
  <div class="fly-node verify">Smart meter + device verification</div>
  <div class="fly-node balance">Locked Storage Balance</div>
  <div class="fly-node upgrade">Battery / charger / hot water / controls</div>
  <div class="center-node">More home flexibility</div>
</div>

<div class="bottom-line">Behaviour creates infrastructure capacity.</div>

::notes::
Storage Balance is locked, non-cash, and pointed at real energy upgrades. More flexible homes can absorb more surplus, which earns more upgrade capacity.
::

---
layout: default
---

<section class="map-slide">
  <div>
    <p class="kicker">BEACHHEAD</p>
    <h2>Launch in NSW solar suburbs.</h2>
    <p class="big-copy">Household-first Battery Builder for solar suburbs, with retailers, networks and installers as partner paths.</p>
    <div class="fine-print">Federal Cheaper Home Batteries and NSW VPP incentives are eligibility-dependent tailwinds, not universal promises.</div>
  </div>
  <div class="region-card">
    <div class="region nsw"><strong>NSW</strong><span>launch wedge</span></div>
    <div class="region sa"><strong>SA</strong><span>solar-sponge behaviour already needed</span></div>
    <div class="region wa"><strong>WA</strong><span>program-backed VPP alignment</span></div>
  </div>
</section>

::notes::
NSW gives scale, solar pressure, VPP pathways and installer channels. South Australia and Western Australia are proof points for expansion logic, not claims that every incentive applies to every home.
::

---
layout: default
---

<p class="kicker">BUSINESS</p>
<h2>The value stack compounds through partners.</h2>

<div class="value-grid">
  <div><span>Households</span><strong>Lower bills + storage pathway</strong></div>
  <div><span>Retailers</span><strong>Price-risk optimization + retention</strong></div>
  <div><span>Networks</span><strong>Local constraint relief</strong></div>
  <div><span>Installers / OEMs</span><strong>Qualified upgrade pipeline</strong></div>
  <div class="wide"><span>Solar Sponge</span><strong>Share of verified value, managed hardware/service margin, compliant partner revenue</strong></div>
</div>

::notes::
The lead customer is the household because trust starts there. The commercial scale comes from partners who need flexible demand, validated events, and a growing upgrade pipeline.
::

---
layout: default
---

<section class="simulation-slide">
  <div>
    <p class="kicker">DEMO / SIMULATION</p>
    <h2>One sunny day becomes absorbed kWh and upgrade progress.</h2>
    <p class="big-copy">Illustrative economics: an 11am surplus event shifts approved loads without breaking household guardrails.</p>
  </div>
  <div class="sim-card">
    <div class="timeline">
      <span>11:00</span>
      <span>11:20</span>
      <span>12:10</span>
      <span>13:05</span>
    </div>
    <div class="load-bars">
      <div style="--w: 78%">EV top-up <b>4.0 kWh</b></div>
      <div style="--w: 58%">Hot water <b>2.4 kWh</b></div>
      <div style="--w: 46%">Pool pump <b>1.5 kWh</b></div>
      <div style="--w: 64%">Battery charge <b>1.7 kWh</b></div>
    </div>
    <div class="sim-result">
      <strong>9.6 kWh</strong>
      <span>useful load shifted</span>
      <strong>$1.80</strong>
      <span>illustrative Storage Balance</span>
    </div>
  </div>
</section>

::notes::
This is the concrete automation loop. The numbers are illustrative until validated against partner tariffs, meter data and device telemetry, but the flow shows exactly what gets measured.
::

---
layout: cover
---

<div class="close-slide">
  <p class="kicker">ASK</p>
  <h2>Before we switch solar off, let's ask Australia's homes what they can do.</h2>
  <p class="lede">Help us turn solar surplus into the world's largest distributed home battery flywheel.</p>
  <div class="ask-grid">
    <span>NSW pilot partners</span>
    <span>Retailer / DNSP data</span>
    <span>Hardware partners</span>
    <span>Installer network</span>
    <span>Model validation</span>
  </div>
</div>

::notes::
Close with the partner ask: NSW pilot partners, retailer and DNSP data, hardware partners, installer network, and model validation support. The thesis is simple: send surplus solar home and turn it into durable household infrastructure.
::

---
src: ./speaker-script.md
---
