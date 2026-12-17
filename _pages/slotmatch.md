---
layout: paper
permalink: /slotmatch/
title: SlotMatch
description: "Distilling Object-Centric Representations for Unsupervised Video Segmentation"
nav: false
conference: WACV 2027
presentation: Oral presentation
---

<div class="paper-meta">
  <p class="authors">
    <span>Diana-Nicoleta Grigore<sup>1,*</sup>,</span>
    <span>Neelu Madan<sup>2,*</sup>,</span>
    <span>Andreas M&oslash;gelmose<sup>2</sup>,</span>
    <span>Thomas B. Moeslund<sup>2</sup>,</span>
    <span>Radu Tudor Ionescu<sup>1</sup></span>
  </p>
  <p class="affiliations"><span><sup>1</sup> University of Bucharest</span><span><sup>2</sup> Aalborg University</span></p>
  <p class="contribution">* Equal contribution</p>
  <div class="paper-links" aria-label="Paper resources">
    <a class="resource-link primary" href="https://arxiv.org/abs/2508.03411"><span class="icon icon-paper" aria-hidden="true"></span>Paper</a>
    <a class="resource-link" href="https://github.com/dianagrigore/SlotMatch"><span class="icon icon-github" aria-hidden="true"></span>Code</a>
    <a class="resource-link" href="#citation"><span class="citation-symbol" aria-hidden="true">{ }</span>BibTeX</a>
  </div>
</div>

<nav class="section-nav" aria-label="Paper sections">
  <a href="#question">Overview</a><a href="#study">Findings</a><a href="#method">Method</a><a href="#efficiency">Efficiency</a><a href="#citation">Citation</a>
</nav>

<section class="overview" aria-labelledby="question">
  <p class="eyebrow">The research question</p>
  <h2 id="question">How should object-centric models be distilled?</h2>
  <p class="summary">A study of what to transfer from a large teacher to a compact student, and how. Across the tested strategies, a simple principle emerges: <strong>distill slot directions, not magnitudes.</strong></p>
  <dl class="highlights">
    <div><dt><span>01</span> The representation</dt><dd>Transfer object slots<span>Compared with encoder features and reconstructed outputs.</span></dd></div>
    <div><dt><span>02</span> The objective</dt><dd>Align directions, not magnitudes<span>Cosine similarity outperforms the evaluated alternatives.</span></dd></div>
    <div><dt><span>03</span> The constraints</dt><dd>More imitation is not always better<span>Extra reconstruction and norm KD can reduce mask quality.</span></dd></div>
  </dl>

  <div class="demo-gallery" data-gallery>
    <div class="demo-heading"><h3>Object-centric segmentation in motion</h3><span class="scene-count" aria-hidden="true"><span data-scene-count>01</span> / 04</span></div>
    <div class="scene-tabs" role="tablist" aria-label="Video sequences" hidden>
      <button id="tab-gymnastics" type="button" role="tab" aria-selected="true" aria-controls="scene-gymnastics"><img src="{{ '/assets/slotmatch/gymnastics.jpg' | relative_url }}" alt="" width="64" height="40"><span>Gymnastics</span></button>
      <button id="tab-dog" type="button" role="tab" aria-selected="false" aria-controls="scene-dog" tabindex="-1"><img src="{{ '/assets/slotmatch/comparison.jpg' | relative_url }}" alt="" width="64" height="40"><span>Dog</span></button>
      <button id="tab-motocross" type="button" role="tab" aria-selected="false" aria-controls="scene-motocross" tabindex="-1"><img src="{{ '/assets/slotmatch/motocross.jpg' | relative_url }}" alt="" width="64" height="40"><span>Motocross</span></button>
      <button id="tab-cattle" type="button" role="tab" aria-selected="false" aria-controls="scene-cattle" tabindex="-1"><img src="{{ '/assets/slotmatch/baseline-comparison.jpg' | relative_url }}" alt="" width="64" height="40"><span>Cattle</span></button>
    </div>
    <figure class="demo-panel" id="scene-gymnastics" role="tabpanel" aria-labelledby="tab-gymnastics" tabindex="0">
    <video controls muted loop playsinline preload="none" width="1280" height="716" poster="{{ '/assets/slotmatch/gymnastics.jpg' | relative_url }}" aria-label="Video segmentation comparison on a gymnastics sequence" data-demo>
      <source src="{{ '/assets/slotmatch/gymnastics.mp4' | relative_url }}" type="video/mp4">
      <a href="{{ '/assets/slotmatch/gymnastics.mp4' | relative_url }}">Download the comparison video</a>.
    </video>
      <figcaption>Gymnastics &middot; Original, teacher, non-distilled student, and SlotMatch.</figcaption>
    </figure>
    <figure class="demo-panel" id="scene-dog" role="tabpanel" aria-labelledby="tab-dog" tabindex="0">
      <video controls muted loop playsinline preload="none" width="1280" height="716" poster="{{ '/assets/slotmatch/comparison.jpg' | relative_url }}" aria-label="Teacher, student, and SlotMatch comparison on a dog sequence" data-demo>
        <source src="{{ '/assets/slotmatch/comparison.mp4' | relative_url }}" type="video/mp4">
        <a href="{{ '/assets/slotmatch/comparison.mp4' | relative_url }}">Download the comparison video</a>.
      </video>
      <figcaption>Dog &middot; Original, teacher, non-distilled student, and SlotMatch.</figcaption>
    </figure>
    <figure class="demo-panel" id="scene-motocross" role="tabpanel" aria-labelledby="tab-motocross" tabindex="0">
      <video controls muted loop playsinline preload="none" width="1280" height="476" poster="{{ '/assets/slotmatch/motocross.jpg' | relative_url }}" aria-label="VideoSAUR and SlotMatch comparison on a motocross sequence" data-demo>
        <source src="{{ '/assets/slotmatch/motocross.mp4' | relative_url }}" type="video/mp4">
        <a href="{{ '/assets/slotmatch/motocross.mp4' | relative_url }}">Download the comparison video</a>.
      </video>
      <figcaption>Motocross &middot; Original, teacher, non-distilled student, VideoSAUR, and SlotMatch.</figcaption>
    </figure>
    <figure class="demo-panel" id="scene-cattle" role="tabpanel" aria-labelledby="tab-cattle" tabindex="0">
      <video controls muted loop playsinline preload="none" width="1280" height="476" poster="{{ '/assets/slotmatch/baseline-comparison.jpg' | relative_url }}" aria-label="VideoSAUR and SlotMatch comparison on a cattle sequence" data-demo>
        <source src="{{ '/assets/slotmatch/baseline-comparison.mp4' | relative_url }}" type="video/mp4">
        <a href="{{ '/assets/slotmatch/baseline-comparison.mp4' | relative_url }}">Download the comparison video</a>.
      </video>
      <figcaption>Cattle &middot; Original, teacher, non-distilled student, VideoSAUR, and SlotMatch.</figcaption>
    </figure>
    <p class="demo-note">Teacher: SlotContrast. Student: no distillation. Distilled / Distillation: SlotMatch. Equal playback speed across panels; videos compare segmentation quality, not inference speed.</p>
  </div>
</section>

<section class="paper-section" aria-labelledby="study">
  <p class="eyebrow">01 / Comparative study</p>
  <h2 id="study">A study of object-centric distillation</h2>
  <p>We compare distillation targets and objectives on MOVi-E, YTVIS-2021, and DAVIS 2017. Cosine slot distillation leads the evaluated alternatives on all six video-level metrics. Additional reconstruction distillation or explicit norm matching can hurt segmentation quality.</p>
  <div class="table-scroll" role="region" aria-label="Distillation strategy comparison" tabindex="0">
    <table class="strategy-table">
      <caption>Video-level FG-ARI and mBO (&uarr;). Comparisons from the paper and supplementary analysis.</caption>
      <colgroup><col class="method-column"></colgroup>
      <colgroup span="2"></colgroup><colgroup span="2"></colgroup><colgroup span="2"></colgroup>
      <thead>
        <tr><th scope="col" rowspan="2">Distillation strategy</th><th scope="colgroup" colspan="2">MOVi-E</th><th scope="colgroup" colspan="2">YTVIS-2021</th><th scope="colgroup" colspan="2">DAVIS 2017</th></tr>
        <tr><th scope="col">FG-ARI &uarr;</th><th scope="col">mBO &uarr;</th><th scope="col">FG-ARI &uarr;</th><th scope="col">mBO &uarr;</th><th scope="col">FG-ARI &uarr;</th><th scope="col">mBO &uarr;</th></tr>
      </thead>
      <tbody>
        <tr><th scope="row">SlotContrast (teacher)</th><td>81.7</td><td>28.6</td><td>36.8</td><td>32.4</td><td>73.3</td><td>11.8</td></tr>
        <tr class="group-start"><th scope="row">Student (no KD)</th><td>76.6</td><td>30.1</td><td>37.2</td><td>32.1</td><td>76.6</td><td>11.6</td></tr>
        <tr><th scope="row">Feature KD</th><td>80.1</td><td>28.1</td><td>35.9</td><td>31.4</td><td>91.6</td><td>12.7</td></tr>
        <tr><th scope="row">Reconstruction KD</th><td>81.1</td><td>29.1</td><td>35.6</td><td>31.8</td><td>88.4</td><td>20.3</td></tr>
        <tr><th scope="row">Contrastive KD</th><td>20.3</td><td>25.6</td><td>35.5</td><td>31.2</td><td>88.4</td><td>13.2</td></tr>
        <tr><th scope="row">Adversarial KD</th><td>20.4</td><td>14.9</td><td>15.0</td><td>15.4</td><td>88.0</td><td>11.1</td></tr>
        <tr><th scope="row">Slot KD (L2)</th><td>78.6</td><td>26.4</td><td>36.9</td><td>32.6</td><td>89.6</td><td>20.0</td></tr>
        <tr class="ours"><th scope="row">SlotMatch (cosine slot KD)</th><td>81.8</td><td>30.5</td><td>37.3</td><td>32.8</td><td>92.8</td><td>31.6</td></tr>
        <tr class="group-start"><th scope="row">SlotMatch + reconstruction KD</th><td>66.2</td><td>24.1</td><td>36.1</td><td>31.1</td><td>91.2</td><td>12.4</td></tr>
        <tr><th scope="row">SlotMatch + norm KD</th><td>&mdash;</td><td>&mdash;</td><td>&mdash;</td><td>&mdash;</td><td>88.0</td><td>17.9</td></tr>
      </tbody>
    </table>
  </div>
  <p class="result-note">FG-ARI measures object grouping; mBO measures mask overlap. Higher is better for both. SlotMatch results are averaged over three runs; &mdash; indicates an unreported setting. The full paper reports image-level metrics and variability.</p>
  <div class="findings">
    <div><h3>Directions carry the alignment</h3><p>Our hypothesis is that slot directions encode semantic similarity and relational structure, while magnitudes may retain teacher-specific scale artifacts. Cosine KD preserves freedom in the student's slot norms.</p></div>
    <div><h3>More imitation is not always better</h3><p>On DAVIS, adding norm KD reduces video mBO from 31.6 to 17.9. The analysis separates angular mismatch from magnitude mismatch, helping explain why additional constraints may conflict with selective transfer.</p></div>
  </div>
  <p class="result-note study-scope">Scope: these findings concern the evaluated slot-based models and segmentation benchmarks. They do not establish that ignoring slot magnitudes is always beneficial; the effect of extra distillation constraints can depend on the architecture and loss weighting.</p>
</section>

<section class="paper-section" aria-labelledby="method">
  <p class="eyebrow">02 / Method</p>
  <h2 id="method">SlotMatch: a simple directional objective</h2>
  <p>A cosine-based loss aligns corresponding teacher and student slots. The student retains its own feature reconstruction and temporal contrastive objectives; no teacher-output reconstruction distillation is needed. The teacher stays frozen, and only the compact student is used at inference.</p>
  <figure>
    <img src="{{ '/assets/slotmatch/framework.png' | relative_url }}" alt="SlotMatch framework: the same video frames feed a compact student and a frozen teacher. A cosine loss aligns their slots, while the student learns with reconstruction and temporal contrastive losses." width="1336" height="648" loading="lazy">
    <figcaption>Slot distillation transfers object-centric structure; the student's own reconstruction and temporal contrastive losses preserve scene information, slot diversity, and consistency.</figcaption>
  </figure>
</section>

<section class="paper-section" aria-labelledby="efficiency">
  <p class="eyebrow">03 / Practical outcome</p>
  <h2 id="efficiency">Selective transfer. A lighter model.</h2>
  <p>The resulting student matches or exceeds its SlotContrast teacher on the reported benchmarks, while reducing the computational cost.</p>
  <dl class="efficiency-stats">
    <div><dt>3.6&times;</dt><dd>fewer parameters<span>91.0M &rarr; 25.2M</span></dd></div>
    <div><dt>2.7&times;</dt><dd>fewer FLOPs<span>8826 &rarr; 3267 GFLOPs</span></dd></div>
    <div><dt>2.77&times;</dt><dd>maximum speedup<span>NVIDIA RTX 2080</span></dd></div>
  </dl>
  <div class="efficiency">
    <figure>
      <img src="{{ '/assets/slotmatch/quality-speed.png' | relative_url }}" alt="YTVIS-2021 plot of video mBO against inference FPS on NVIDIA A100. SlotMatch is faster and scores higher than the teacher; bubble area denotes parameter count." width="792" height="520" loading="lazy">
      <figcaption>Quality versus inference speed on NVIDIA A100. Bubble area indicates model size.</figcaption>
    </figure>
    <div>
      <h3>Inference cost</h3>
      <div class="table-scroll" role="region" aria-label="Inference times by GPU" tabindex="0">
        <table class="timings">
          <caption>Milliseconds per video &darr;</caption>
          <thead><tr><th scope="col">GPU</th><th scope="col">Teacher</th><th scope="col">SlotMatch</th></tr></thead>
          <tbody>
            <tr><th scope="row">A100</th><td>347.4</td><td class="best">186.0</td></tr>
            <tr><th scope="row">RTX 3090</th><td>700.5</td><td class="best">261.4</td></tr>
            <tr><th scope="row">RTX 2080</th><td>916.5</td><td class="best">331.0</td></tr>
          </tbody>
        </table>
      </div>
      <p class="result-note">Measured on YTVIS-2021 videos averaging 30 frames. Speedups range from 1.87&times; (A100) to 2.77&times; (RTX 2080). Values from Table 2.</p>
    </div>
  </div>
</section>

<section class="paper-section" aria-labelledby="citation">
  <p class="eyebrow">04 / Reference</p>
  <div class="citation-heading"><h2 id="citation">Citation</h2><button class="copy-citation" type="button" data-copy-citation hidden><span class="icon icon-copy" aria-hidden="true"></span><span data-copy-label>Copy BibTeX</span></button><span class="sr-only" role="status" data-copy-status></span></div>
  <pre><code>@inproceedings{grigore2027slotmatch,
  title={SlotMatch: Distilling Object-Centric Representations
         for Unsupervised Video Segmentation},
  author={Grigore, Diana-Nicoleta and Madan, Neelu and
          Mogelmose, Andreas and Moeslund, Thomas B. and
          Ionescu, Radu Tudor},
  booktitle={Winter Conference on Applications of Computer Vision},
  year={2027}
}</code></pre>
</section>
