
// Smooth scroll for in-page links
document.querySelectorAll('a[href^="#"]').forEach(a=>{
  a.addEventListener('click',e=>{
    const tgt = document.querySelector(a.getAttribute('href'));
    if(tgt){ e.preventDefault(); tgt.scrollIntoView({behavior:'smooth', block:'start'}); }
  });
});

// Load dynamic data (optional enhancement)
fetch('site-data.json').then(r=>r.json()).then(data=>{
  document.getElementById('fullName').textContent = data.name;
  document.getElementById('headline').textContent = data.title;
  document.getElementById('summary').textContent = data.summary;

  // skills
  const skillsWrap = document.getElementById('skillsWrap');
  skillsWrap.innerHTML = '';
  for (const [cat, items] of Object.entries(data.skills)) {
    const card = document.createElement('div');
    card.className = 'card';
    card.innerHTML = `<h3>${cat}</h3><div class="tags">${items.map(s=>`<span class='tag'>${s}</span>`).join('')}</div>`;
    skillsWrap.appendChild(card);
  }

  // experience
  const expWrap = document.getElementById('expWrap');
  expWrap.innerHTML = data.experience.map(e=>`
    <div class="card exp-item">
      <h3>${e.role} – ${e.company}</h3>
      <div class="meta">${e.start} — ${e.end}</div>
      <ul>${e.bullets.map(b=>`<li>${b}</li>`).join('')}</ul>
    </div>`).join('');

  // projects
  const projWrap = document.getElementById('projWrap');
  projWrap.innerHTML = data.projects.map(p=>`
    <div class="card">
      <h3>${p.name}</h3>
      <p>${p.desc}</p>
      <div class="tags">${p.stack.map(s=>`<span class='tag'>${s}</span>`).join('')}</div>
    </div>`).join('');

  // certs
  document.getElementById('certs').innerHTML = data.certs.map(c=>`<li>${c}</li>`).join('');

  // education
  document.getElementById('edu').innerHTML = data.education.map(e=>`<li>${e}</li>`).join('');

  // contact
  document.getElementById('email').textContent = data.email;
  document.getElementById('email').href = `mailto:${data.email}`;
  document.getElementById('phone').textContent = data.phone;
  document.getElementById('linkedin').textContent = data.linkedin;
  document.getElementById('linkedin').href = `https://${data.linkedin.replace(/^https?:\/\//,'')}`;
});
