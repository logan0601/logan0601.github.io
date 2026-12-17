---
permalink: /
title: ""
excerpt: ""
author_profile: true
redirect_from: 
  - /about/
  - /about.html
---

{% if site.google_scholar_stats_use_cdn %}
{% assign gsDataBaseUrl = "https://cdn.jsdelivr.net/gh/" | append: site.repository | append: "@google-scholar-stats/" %}
{% else %}
{% assign gsDataBaseUrl = "https://raw.githubusercontent.com/" | append: site.repository | append: "/google-scholar-stats/" %}
{% endif %}
{% assign url = gsDataBaseUrl | append: "gs_data_shieldsio.json" %}

<span class='anchor' id='about-me'></span>

Hi there! 👋

I am a Researcher at ByteDance Seed and a PhD student in the Department of Computer Science and Technology at Tsinghua University.

My research focuses on multi-modal generation, especially 3D generation. I am also exploring agents and RL.

<span class='anchor' id='experience'></span>

# 📖 Experience
- *2026.11 - present*, Researcher, ByteDance Seed
- *2022.09 - present*, Ph.D. Student, Department of Computer Science and Technology, Tsinghua University
- *2018.09 - 2022.06*, B.Eng., Department of Computer Science and Technology, Tsinghua University

<span class='anchor' id='projects'></span>

# 🚀 Projects

<div class='paper-box'><div class='paper-box-image'><div><img src='images/seed3d3.png' alt="Exploded view of a camera model generated with Seed3D 3.0" width="100%"></div></div>
<div class='paper-box-text' markdown="1">
[Seed3D 3.0: Finer Detail, More Control](https://seed.bytedance.com/zh/blog/introducing-seed3d-3-0-finer-detail-more-control)

Seed3D Team at ByteDance Seed

[**Project Page**](https://seed.bytedance.com/en/blog/introducing-seed3d-3-0-finer-detail-more-control)

- Seed3D 3.0 generates 3D assets from one to six reference images, with up to 4K geometry and 8K textures. Artists can choose from five levels of geometric detail, preview a design, and refine individual parts without regenerating the entire model.

</div>
</div>

<div class='paper-box'><div class='paper-box-image'><div><img src='images/seed3d2.png' alt="Seed3D 2.0" width="100%"></div></div>
<div class='paper-box-text' markdown="1">
[Seed3D 2.0: Advancing High-Fidelity Simulation-Ready 3D Content Generation](https://lf3-static.bytednsdoc.com/obj/eden-cn/lapzild-tss/ljhwZthlaukjlkulzlp/pdf/Seed3D_v2.pdf)

Seed3D Team at ByteDance Seed

[**Project Page**](https://seed.bytedance.com/seed3d_2_0)

- We present Seed3D 2.0, an advanced 3D generation system that improves fidelity, material quality, and simulation readiness over Seed3D 1.0. It combines coarse-to-fine geometry generation, unified PBR material synthesis, and simulation-ready scene and part-level modeling for high-quality interactive 3D assets.

</div>
</div>

<div class='paper-box'><div class='paper-box-image'><div><img src='images/seed3d.png' alt="Seed3D" width="100%"></div></div>
<div class='paper-box-text' markdown="1">
[Seed3D 1.0: From Images to High-Fidelity Simulation-Ready 3D Assets](https://arxiv.org/pdf/2510.19944)

Seed3D Team at ByteDance Seed

[**Project Page**](https://seed.bytedance.com/en/seed3d)

- We present Seed3D 1.0, a foundation model that generates simulation-ready 3D assets from single images, addressing the scalability challenge while maintaining physics rigor. Unlike existing 3D generation models, our system produces assets with accurate geometry, well-aligned textures, and realistic physically-based materials.

</div>
</div>

<div class='paper-box'><div class='paper-box-image'><div><img src='images/threestudio.png' alt="threestudio" width="100%"></div></div>
<div class='paper-box-text' markdown="1">
[Threestudio: A unified framework for 3D content generation](https://cg.cs.tsinghua.edu.cn/threestudio/ICCV2023_AI3DCC_threestudio.pdf)

Threestudio Team at Tsinghua University

[**Project Page**](https://github.com/threestudio-project/threestudio)

- We introduce threestudio, an open-source, unified, and modular framework specifically designed for 3D content generation. This framework extends diffusion-based 2D image generation models to 3D generation guidance while incorporating conditions such as text and images. We delineate the modular architecture and design of each component within threestudio.
</div>
</div>

<span class='anchor' id='publications'></span>

# 📝 Publications

<a href='https://scholar.google.com/citations?user=xvOPuFcAAAAJ&hl'><img src="https://img.shields.io/endpoint?url={{ url | url_encode }}&logo=Google%20Scholar&labelColor=f6f6f6&color=9cf&style=flat&label=citations"></a>

<div class='paper-box'><div class='paper-box-image'><div><div class="badge">NIPS 2026</div><img src='images/pygmalion.png' alt="Pygmalion" width="100%"></div></div>
<div class='paper-box-text' markdown="1">
[Pygmalion: Bridging Reconstruction and Generation in Sparse Voxel-based 3D Modeling](https://pygmalionanonymous.github.io/)

**Guan Luo**, Jing Lin, Xuanyu Yi, Jiahang Liu, Song-Hai Zhang, Jianfeng Zhang

[**Project Page**](https://pygmalionanonymous.github.io/)

- We introduce Pygmalion, a sparse voxel autoencoding framework that bridges high-fidelity reconstruction and robust 3D generation. Its coupled SDF parameterization turns decoding perturbations into smooth geometric changes, while sign correction, geometry supervision, and rendering refinement help produce complete surfaces with sharp features and fine details.

</div>
</div>

<div class='paper-box'><div class='paper-box-image'><div><div class="badge">CVPR 2026</div><img src='images/topomesh.png' alt="TopoMesh" width="100%"></div></div>
<div class='paper-box-text' markdown="1">
[TopoMesh: High-Fidelity Mesh Autoencoding via Topological Unification](../projects/topomesh/index.html)

**Guan Luo**, Xiu Li, Rui Chen, Xuanyu Yi, Jing Lin, Chia-Hao Chen, Jiahang Liu, Song-Hai Zhang, Jianfeng Zhang

[**Project Page**](../projects/topomesh/index.html)

- We introduce TopoMesh, a sparse voxel-based VAE that unifies both GT and predicted meshes under a shared Dual Marching Cubes topological framework. This establishes explicit correspondences at the vertex and face level, allowing us to derive explicit mesh-level supervision signals for topology, vertex positions, and face orientations with clear gradients.

</div>
</div>

<div class='paper-box'><div class='paper-box-image'><div><div class="badge">ICCV 2025</div><img src='images/ms3d.png' alt="MS3D" width="100%"></div></div>
<div class='paper-box-text' markdown="1">
[MS3D: High-Quality 3D Generation via Multi-Scale Representation Modeling](https://openaccess.thecvf.com/content/ICCV2025/papers/Luo_MS3D_High-Quality_3D_Generation_via_Multi-Scale_Representation_Modeling_ICCV_2025_paper.pdf)

**Guan Luo**, Jianfeng Zhang

[**Project Page**](https://scholar.google.com/citations?view_op=view_citation&hl=en&user=xvOPuFcAAAAJ&citation_for_view=xvOPuFcAAAAJ:Tyk-4Ss8FVUC)

- We introduce MS3D, a novel multi-scale 3D reconstruction framework. At its core, we introduce a hierarchical structured latent representation for multi-scale modeling, coupled with a multi-scale feature extraction and integration mechanism, which enables progressive reconstruction, effectively decomposing the complex task of detailed geometry reconstruction into a sequence of easier steps.

</div>
</div>

<div class='paper-box'><div class='paper-box-image'><div><div class="badge">ACM MM 2024</div><img src='images/gsedit.png' alt="3D Gaussian Editing" width="100%"></div></div>
<div class='paper-box-text' markdown="1">
[3D Gaussian Editing With A Single Image](https://arxiv.org/pdf/2408.07540)

**Guan Luo**, Tian-Xing Xu, Ying-Tian Liu, Xiao-Xiong Fan, Fang-Lue Zhang, Song-Hai Zhang

[**Project Page**](https://scholar.google.com/citations?view_op=view_citation&hl=en&user=xvOPuFcAAAAJ&authuser=1&citation_for_view=xvOPuFcAAAAJ:9yKSN-GCB0IC)

- We introduce a novel single-image-driven 3D scene editing approach based on 3D Gaussian Splatting, enabling intuitive manipulation via directly editing the content on a 2D image plane. Our method learns to optimize the 3D Gaussians to align with an edited version of the image rendered from a user-specified viewpoint of the original scene.
</div>
</div>

<span class='anchor' id='notes'></span>

# 📖 Notes

<div class="notes-index">
  {% assign topics = "Math,Agent,RL" | split: "," %}
  {% assign note_pages = site.pages | where: "layout", "note" %}
  {% for topic in topics %}
  {% assign topic_id = topic | slugify | prepend: "notes-" %}
  {% assign topic_notes = note_pages | where: "topic", topic | sort: "title" %}
  <section class="notes-topic" aria-labelledby="{{ topic_id }}">
    <h2 id="{{ topic_id }}">{{ topic }}</h2>
    {% if topic_notes.size > 0 %}
    <ul class="notes-index-list">
      {% for note in topic_notes %}
      <li>
        <a class="notes-index-link" href="{{ note.url | relative_url }}" target="_self">
          <span>
            <strong>{{ note.title | escape }}</strong>
            <span class="notes-index-description">{{ note.description | escape }}</span>
          </span>
          <span class="notes-index-arrow" aria-hidden="true">→</span>
        </a>
      </li>
      {% endfor %}
    </ul>
    {% else %}
    <p>No notes yet</p>
    {% endif %}
  </section>
  {% endfor %}
</div>

<hr />

Last updated: 2026-12-16
