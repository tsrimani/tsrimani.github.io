---
layout: profile
permalink: /
redirect_from:
  - /about/
  - /about.html
---
<section class="hero" aria-labelledby="name">
  <div class="intro">
    <h1 id="name">Tathagata Srimani</h1>
    <p class="role">Assistant Professor of Electrical and Computer Engineering<br><a href="https://engineering.cmu.edu/directory/bios/srimani-tathagata.html">Carnegie Mellon University</a></p>
    <p>I lead the <a href="https://www.cmu.edu/ece/nexus/">NEXUS Research Group</a> at CMU. We build 3D chips and probabilistic computers to reduce the time and energy spent moving data. My <a href="https://www.ece.cmu.edu/news-and-events/story/2026/04/srimani-receives-nsf-career-award.html">2026 NSF CAREER Award</a> supports our work on designing and cooling 3D chips.</p>
    <p>I’m also a co-founder and research scientist at <a href="https://www.flucta.ai/">Flucta</a>, where we develop probabilistic processors for AI.</p>
    <div class="links contact">
      <a href="mailto:{{ site.author.email }}"><svg aria-hidden="true" width="19" height="16" viewBox="0 0 20 16" fill="none" stroke="currentColor" stroke-width="1.45"><rect x="1" y="1" width="18" height="14" rx="2"/><path d="m2 3 8 6 8-6"/></svg>{{ site.author.email }}</a>
      <a class="out" href="{{ site.author.googlescholar | escape }}">Google Scholar</a>
    </div>
  </div>
  <img class="portrait" src="/images/srimani-lab.webp" alt="Tathagata Srimani in the lab at Carnegie Mellon" width="1440" height="960" fetchpriority="high">
</section>
<section class="block" id="research" aria-labelledby="research-title">
  <div class="section-top"><h2 id="research-title">Research highlights</h2><a class="more" href="/publications/">All publications →</a></div>
  <div class="features">
    <article>
      <img src="/images/foundry-wafer.webp" width="900" height="675" alt="A patterned semiconductor wafer on a test station">
      <h3><a class="out" href="https://www.cmu.edu/ece/nexus/news/iedm_session_2025.html">3D logic and memory</a></h3>
      <p>We stacked memory above logic on a chip fabricated at SkyWater. At the same read latency and chip area, the prototype delivered four times the read bandwidth and compute throughput of the planar design.</p>
      <div><a href="https://doi.org/10.1109/IEDM50572.2025.11353729">IEDM 2025</a></div>
    </article>
    <article>
      <img class="board" src="/images/ising-board.webp" width="754" height="665" alt="Four digital Ising chips connected on the same green test board">
      <h3><a class="out" href="https://arxiv.org/abs/2611.23883">Probabilistic computing</a></h3>
      <p>How can several chips solve a single optimization problem together? We built a four-chip Ising machine with 27,648 spins and studied how the placement of those spins affects communication between chips.</p>
      <div><a href="https://arxiv.org/abs/2609.07907">Hardware preprint</a> <a href="https://arxiv.org/abs/2611.23883">HPCA 2027, accepted</a></div>
    </article>
    <article>
      <img src="/images/imager.webp" width="840" height="827" alt="Micrograph of an array of repeating blue and gold circuits on a 3D image sensor">
      <h3><a class="out" href="https://doi.org/10.23919/VLSIT.2019.8776514">Computing at the sensor</a></h3>
      <p>We fabricated two layers of carbon nanotube circuits directly above silicon photodetectors. The resulting imager can detect edges in real time, before the image leaves the sensor.</p>
      <div><a href="https://doi.org/10.23919/VLSIT.2019.8776514">VLSI 2019</a> <a href="https://doi.org/10.1038/s41928-020-0419-7">Nature Electronics 2020</a></div>
    </article>
  </div>
</section>
<section class="block split" id="news" aria-labelledby="news-title">
  <div><h2 id="news-title">News &amp; honors</h2><a class="more" href="/cv/#honors">All honors →</a></div>
  <ul class="news">
    <li><time datetime="2026-11">Nov 2026</time><span>Our <a href="https://arxiv.org/abs/2611.23883">paper on distributed digital Ising machines</a> is now on arXiv and will appear at HPCA 2027.</span></li>
    <li><time datetime="2026-08">Aug 2026</time><span>Eric Dubberstein and Atharva Raut were selected for the <a href="https://www.cmu.edu/ece/nexus/news/atharva-eric-pact-src-2026.html">PACT Student Research Competition</a>.</span></li>
    <li><time datetime="2026-07">Jul 2026</time><span>At ICML, we introduced <a href="https://proceedings.mlr.press/v306/lee26j.html">stochastic sparse attention</a>, a way to reduce the data a language model reads from memory as it generates each token.</span></li>
    <li><time datetime="2026-06">Jun 2026</time><span>Our <a href="https://doi.org/10.1109/ISCA66397.2026.00168">PowerWeave</a> paper at ISCA showed how an operating system can manage power across different regions of a GPU.</span></li>
    <li><time datetime="2026-05">May 2026</time><span>Atharva Raut and Je-Wei Chuang won a <a href="https://www.cmu.edu/ece/nexus/news/atharva-qif-2026.html">Qualcomm Innovation Fellowship</a> for their work on thermal models of chiplet systems. Shawn Blanton and I co-advise the project.</span></li>
    <li><time datetime="2026-04">Apr 2026</time><span>I received an <a href="https://www.ece.cmu.edu/news-and-events/story/2026/04/srimani-receives-nsf-career-award.html">NSF CAREER Award</a> to develop design methods for 3D integrated circuits and train students in semiconductor engineering.</span></li>
    <li><time datetime="2025-12">Dec 2025</time><span><a href="https://news.stanford.edu/stories/2025/12/monolithic-3d-chip-foundry-breakthrough-ai">Stanford Report</a> covered our 3D chip demonstration at IEDM.</span></li>
    <li><time datetime="2025-10">Oct 2025</time><span>I became a <a href="https://www.cmu.edu/ece/nexus/news/srimani-ieee-senior-member.html">Senior Member of IEEE</a>.</span></li>
  </ul>
</section>
<section class="block split">
  <h2>Join NEXUS</h2>
  <div><p>Interested in working with us? See <a href="https://www.cmu.edu/ece/nexus/positions/index.html">research opportunities at NEXUS</a> for undergraduate, master’s and postdoctoral positions. Prospective Ph.D. students should apply through <a href="https://www.ece.cmu.edu/admissions/index.html">CMU Electrical and Computer Engineering</a>.</p></div>
</section>
