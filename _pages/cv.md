---
layout: portfolio-page
title: "Résumé"
permalink: /cv/
redirect_from:
  - /resume
---

Education
======
* **Ph.D., Industrial Engineering and Operations Research**, University of Illinois Chicago (UIC), *Jan 2024 – Present*  
  PhD candidate (passed preliminary exam December 2026), Human-Centered Engineering (HCE) Lab  
  *Focus:* Human Factors, Extended Reality (VR, AR, MR), Human–Robot Teaming, Virtual Experimentation
* **Doctoral studies in Systems Engineering**, Oakland University, *2022–2023* (transferred to UIC)
* **B.S., Computer Information Systems**, Al-Balqa Applied University, *2019*

Research Appointments
======
* **Graduate Research Assistant**, Human-Centered Engineering Lab, UIC, *2024 – Present*  
* **Graduate Research Assistant**, Human-Centered Engineering Lab, Oakland University, *2022–2023*

Research Community Leadership
======
* **Organizer**, International Workshop on eXtended Reality for Industrial and Occupational Supports (XRIOS), IEEE Conference on Virtual Reality and 3D User Interfaces (IEEE VR 2026), 2026 
* **Communications Director**, Extended Reality Technical group (XRTG), Human Factors And Ergonomics *ASPIRE, 2026* 

Awards and Honors
======
* **First Place, Best Student Paper**, HFES Extended Reality Technical Group, ASPIRE 2026. [UIC department coverage](https://mie.uic.edu/news-stories/students-alum-win-at-human-factors-and-ergonomics-society-meeting/).
* **Finalist, Alphonse Chapanis Paper Award**, HFES ASPIRE 2026.

Publications
======
{% assign published = site.publications | sort: "date" | reverse %}
<ul class="publications">
{% for paper in published %}
{% include portfolio-paper.html paper=paper %}
{% endfor %}
</ul>

Manuscripts in Progress
======
{% include portfolio-manuscripts.html %}

Technical Skills
======
* **VR & Simulation:** Unity, Unreal Engine 5, CARLA, Blender, immersive prototyping, multi-agent simulation.  
* **Programming & Data:** Python, RStudio, MATLAB. 
* **Experimental Methods:** Design of experiments, Physiological data, VR, online studies.
* **Statistics & Modeling:** Parametric and nonparametric analysis.
* **Tooling:** Git/GitHub, LaTeX/Overleaf, Figma, Final Cut Pro, Jekyll (GitHub Pages)  
* **Domains:** Human Factors, Virtual Reality, Transportation, Manufacturing, Cognitive Science. 

Professional Links
======
* **Scholar:** [Google Scholar](https://scholar.google.com/citations?user=ywoPBf8AAAAJ&hl=en)  
* **ResearchGate:** [Ahmad Albawaneh](https://www.researchgate.net/profile/Ahmad-Albawaneh-2)  
* **LinkedIn:** [linkedin.com/in/ahmadbawaneh](https://linkedin.com/in/ahmadbawaneh)
* **Lab:** [Human-Centered Engineering Lab (UIC)](https://sites.google.com/view/human-centered-engineering/home)  

*Last updated {{ site.time | date: "%B %Y" }}*
