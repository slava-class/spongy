---
theme: default
title: Solar Sponge - Australia's Home Battery Flywheel
info: |
  Solar Sponge hackathon pitch deck.
  Three-minute Slidev deck with presenter notes.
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
    <p class="lede">Soak up surplus solar today. Build home storage tomorrow.</p>
    <div class="opening-catch">
      <span>Before we switch solar off,</span>
      <strong>ask Australia's homes what they can do.</strong>
      <small>Then help them become the storage the grid needs.</small>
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
    <div class="flow-pill">solar spill event -> useful demand -> storage capacity</div>
  </div>
</div>

::notes::
Solar Sponge is Australia's home battery flywheel. Before we switch solar off, let's ask Australia's homes what they can do, then help them become the storage the grid needs. It does not just manage batteries. It helps households earn their way toward them by soaking up surplus solar with useful loads today.
::

---
layout: default
---

<section class="two-col">
  <div>
    <p class="kicker">PROBLEM + INSIGHT</p>
    <h2>Solar spills at midday. Homes peak at night.</h2>
    <p class="big-copy">The clean-energy problem is now timing and local coordination.</p>
    <div class="callout">Reverse demand response rewards useful demand during surplus, not wasteful consumption.</div>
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
Australia increasingly has clean energy arriving when households are not ready to use it. That creates curtailment, negative-price pressure, local network stress, and evening peaks. Solar Sponge moves useful demand like water heating, mobility, comfort, pool filtration and battery charging into the cleanest window.
::

---
layout: default
---

<p class="kicker">NOT JUST A VPP</p>
<h2>Not just dispatch. Capacity creation.</h2>
<p class="big-copy narrow">Most VPPs start after the battery is installed. Solar Sponge starts before the battery: it builds the household flexibility and Storage Balance that get the battery installed.</p>

<div class="compare-grid">
  <div class="compare-card old">
    <span class="label">Typical VPP</span>
    <h3>Dispatch existing capacity</h3>
    <p>Manage batteries and devices the household already bought.</p>
    <div class="arrow down">after purchase</div>
  </div>
  <div class="compare-card new">
    <span class="label">Solar Sponge</span>
    <h3>Create new capacity</h3>
    <p>Verify useful solar-spill responses, grow Storage Balance, fund the next control or storage upgrade.</p>
    <div class="arrow up">before the battery</div>
  </div>
</div>

::notes::
This is the answer to the VPP objection. We are not only dispatching existing batteries. We start before the battery by building useful flexibility, proving value, and funding the next household upgrade.
::

---
layout: default
---

<section class="phone-slide">
  <div>
    <p class="kicker">CUSTOMER EXPERIENCE</p>
    <h2>Set outcomes once. Spongy handles timing.</h2>
    <p class="big-copy">The assistant negotiates between the home, the grid and the cheapest clean-energy window.</p>
    <div class="mini-trust">
      <span><b>Manual</b> discretionary loads</span>
      <span><b>Automatic</b> approved safe loads</span>
      <span><b>Never touch</b> exclusions</span>
    </div>
  </div>
  <div class="phone">
    <div class="phone-top">Spongy</div>
    <div class="message">
      <strong>Solar spill from 12:10-1:05.</strong>
      <span>Pre-cool to 23C now?</span>
      <em>Earn $0.80 Storage Balance.</em>
    </div>
    <div class="phone-actions">
      <button>Run now</button>
      <button class="secondary">Not today</button>
    </div>
  </div>
</section>

::notes::
Customers do not manage daily energy decisions. They set outcomes once: EV ready by 7am, hot water ready, comfort range, pool filtered, battery reserve and never-touch devices. Spongy prompts for manual loads, runs standing opt-ins for approved safe loads, and respects exclusions.
::

---
layout: default
---

<section class="two-col">
  <div>
    <p class="kicker">HOME KIT</p>
    <h2>Control without unsafe DIY.</h2>
    <p class="big-copy">The Home Kit matches each load to its safe control path.</p>
    <div class="callout">Five plugs do not control a house.</div>
  </div>
  <div class="ladder">
    <div><span>1</span><strong>Safe plug-load controls</strong><p>AU-compliant smart plugs for selected simple plug-in loads.</p></div>
    <div><span>2</span><strong>Supported APIs</strong><p>EV chargers, vehicles, inverters, tariffs and HVAC where supported.</p></div>
    <div><span>3</span><strong>Certified partner paths</strong><p>Electrician, OEM or partner-installed controls for hot water, pool pumps, batteries and hardwired systems.</p></div>
  </div>
</section>

::notes::
The Home Kit is a managed control layer, not a gadget bundle. Smart plugs are only for safe plug-in loads. EV charging, hot water, switchboards, pool pumps, fixed HVAC, batteries, inverters and hardwired loads use certified API, electrician or partner-installed paths.
::

---
layout: default
---

<p class="kicker">FLYWHEEL</p>
<h2>Every verified event funds the next upgrade.</h2>

<div class="flywheel">
  <div class="fly-node surplus">Surplus solar event</div>
  <div class="fly-node load">Useful demand</div>
  <div class="fly-node verify">Meter + device verified</div>
  <div class="fly-node balance">Storage Balance</div>
  <div class="fly-node upgrade">Home upgrade</div>
  <div class="center-node">More home flexibility</div>
</div>

<div class="bottom-line">Storage Balance grows the next layer of distributed storage.</div>

::notes::
Storage Balance is locked, non-transferable, and pointed at real energy upgrades. More flexible homes can absorb more surplus, which earns more upgrade capacity. This is the household battery-building engine.
::

---
layout: default
---

<section class="map-slide">
  <div>
    <p class="kicker">BEACHHEAD</p>
    <h2>Retailer/DNSP-backed NSW pilot.</h2>
    <p class="big-copy">Start where household solar pressure, customer scale, battery incentives and local network value overlap.</p>
    <div class="fine-print">Retailer owns the household relationship. DNSP validates which local part of the grid needs soaking today.</div>
  </div>
  <div class="region-card">
    <div class="region nsw"><strong>NSW</strong><span>scale + NEM + VPP pathway</span></div>
    <div class="region retailer"><strong>Retailer</strong><span>customers, billing, rewards, tariffs</span></div>
    <div class="region dnsp"><strong>DNSP</strong><span>constraint zones + local solar-spill signals</span></div>
    <div class="region proof"><strong>SA + WA</strong><span>proof points, not the first wedge</span></div>
  </div>
</section>

::notes::
DNSP stands for Distribution Network Service Provider: the local poles-and-wires company. NSW examples include Ausgrid, Endeavour Energy and Essential Energy.

The DNSP is not just a funder. It identifies high-solar constraint zones, sends or validates local solar-spill event signals, proves local network value, and can co-fund pilots as a cheaper alternative to network upgrades. The retailer handles customer acquisition, billing, rewards, tariffs and the household relationship.

NSW is the best first beachhead because it combines a large household market, large solar-suburb footprint, NEM participation, NSW VPP incentives, federal battery discount stacking where eligible, multiple DNSPs with constraint problems, and enough scale to feel nationally meaningful. SA proves solar-sponge behaviour is needed; WA shows program and VPP battery alignment.
::

---
layout: default
---

<section class="simulation-slide">
  <div>
    <p class="kicker">DEMO + VALUE</p>
    <h2>Sunny-day event becomes verified kWh and Storage Balance.</h2>
    <p class="big-copy">Hackathon simulator: spill event, household profile, guardrails, dispatch plan, kWh estimate, Storage Balance ledger.</p>
    <div class="compact-value-grid">
      <span>Households: lower bills + storage pathway</span>
      <span>Retailers: flexible demand</span>
      <span>Networks: constraint relief</span>
      <span>Installers: upgrade pipeline</span>
    </div>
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
      <span>useful demand shifted</span>
      <strong>$1.80</strong>
      <span>illustrative Storage Balance</span>
    </div>
  </div>
</section>

::notes::
This is the credible hackathon demo, not a fake production claim. The numbers are illustrative until validated against partner tariffs, meter data and device telemetry. The business value is simple: households lower bills and build storage, retailers get flexible demand, networks reduce constraint stress, installers get upgrade demand, and Solar Sponge earns from verified value plus managed hardware and service revenue.
::

---
layout: cover
---

<div class="close-slide">
  <p class="kicker">ASK</p>
  <h2>Before we switch solar off, let's ask Australia's homes what they can do.</h2>
  <p class="lede">Then help them become the storage the grid needs.</p>
  <div class="ask-grid">
    <span>NSW pilot partners</span>
    <span>Retailer / DNSP data</span>
    <span>Hardware partners</span>
    <span>Installer network</span>
    <span>Model validation</span>
  </div>
</div>

::notes::
Close with the partner ask: NSW pilot partners, retailer and DNSP data, hardware partners, installer network, and model validation support. The one-line close is: before we switch solar off, let's ask Australia's homes what they can do, then help them become the storage the grid needs.
::
