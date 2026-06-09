const students = [
 {name:'DIOGO DE MATOS NOGUEIRA', course:'OPERADOR DE COMPUTADOR ESSENCIAL', status:'ATRASADO', modules:4},
 {name:'CAYO GABRYEL SILVA', course:'OPERADOR DE COMPUTADOR ESSENCIAL', status:'CERTO', modules:0},
 {name:'JOCIMAR AUGUSTINHO SILVA', course:'OPERADOR DE COMPUTADOR COMPLETO', status:'CERTO', modules:0},
 {name:'DAIANE FERREIRA MACHADO', course:'OPERADOR DE COMPUTADOR COMPLETO', status:'ATRASADO', modules:2},
 {name:'JUAN CRUZ CARDOSO', course:'DESENVOLVEDOR DE GAMES', status:'CERTO', modules:0},
 {name:'LUKAS FERREIRA HONORATO', course:'OPERADOR DE COMPUTADOR COMPLETO', status:'MÉDIO', modules:1},
 {name:'ANA CLARA DOS SANTOS RIBEIRO', course:'OPERADOR DE COMPUTADOR COMPLETO', status:'ATRASADO', modules:2},
 {name:'ANA LUIZA SALLES DA SILVA', course:'GESTOR ADMINISTRATIVO INFORMATIZADO', status:'CERTO', modules:0},
 {name:'JOSÉ DOS SANTOS SILVA', course:'MELHOR IDADE ESSENCIAL', status:'CERTO', modules:0},
 {name:'SARAH DE OLIVEIRA PEREIRA', course:'OPERADOR DE COMPUTADOR COMPLETO', status:'ATRASADO', modules:2},
 {name:'JOÃO VICTOR DE GOMES DE OLIVEIRA', course:'OPERADOR DE COMPUTADOR ESSENCIAL', status:'CERTO', modules:0},
 {name:'LUAN COSTA DOS SANTOS', course:'OPERADOR DE COMPUTADOR COMPLETO', status:'CERTO', modules:0},
 {name:'LORRAYNE COSTA DOS SANTOS', course:'OPERADOR DE COMPUTADOR COMPLETO', status:'CERTO', modules:0},
 {name:'KAIQUE DA SILVA DOS SANTOS', course:'OPERADOR DE COMPUTADOR COMPLETO', status:'ATRASADO', modules:4},
 {name:'ANA CLARA ALVES JANUÁRIO', course:'OPERADOR DE COMPUTADOR COMPLETO', status:'ATRASADO', modules:4},
 {name:'GUSTAVO DA CONCEIÇÃO NUNES', course:'OPERADOR DE COMPUTADOR COMPLETO', status:'MÉDIO', modules:1},
 {name:'LARISSA GOES GONDINHO', course:'OPERADOR DE COMPUTADOR COMPLETO', status:'CERTO', modules:0},
 {name:'ISAAC SOARES MARTINS', course:'OPERADOR DE COMPUTADOR COMPLETO', status:'CERTO', modules:0},
 {name:'SOPHIA FERREIRA BRITO DA SILVA', course:'OPERADOR DE COMPUTADOR COMPLETO', status:'MÉDIO', modules:1},
 {name:'ADRIELLY DA SILVA MOREIRA NUNES', course:'OPERADOR DE COMPUTADOR COMPLETO', status:'MÉDIO', modules:1},
 {name:'JULIANA PASSOS DA SILVA', course:'OPERADOR DE COMPUTADOR COMPLETO', status:'CERTO', modules:0},
 {name:'ANA JULIA PASSOS DA SILVA', course:'OPERADOR DE COMPUTADOR COMPLETO', status:'CERTO', modules:0},
 {name:'NICOLAS DAVI SILVA GALVÃO BRITO', course:'OPERADOR DE COMPUTADOR ESSENCIAL', status:'MÉDIO', modules:1},
 {name:'PATRÍCIA BARRETO ABRAHAM', course:'PACOTE OFFICE', status:'ATRASADO', modules:3},
 {name:'JOÃO PEDRO DA SILVA MARTINS', course:'ANALISTA EXBI', status:'CERTO', modules:0},
 {name:'CARINE FRANÇA DE MELO MARINS', course:'OPERADOR DE COMPUTADOR ESSENCIAL', status:'ATRASADO', modules:2},
 {name:'BRUNA CADETE MORAES', course:'OPERADOR DE COMPUTADOR COMPLETO', status:'ATRASADO', modules:6},
 {name:'CAMILLE DE ABREU PESSOA DE OLIVEIRA', course:'OPERADOR DE COMPUTADOR ESSENCIAL', status:'CERTO', modules:0},
 {name:'MARIA EDUARDA FERREIRA DA SILVA', course:'OPERADOR DE COMPUTADOR COMPLETO', status:'CERTO', modules:0},
 {name:'MÔNICA CUNHA DE JESUS', course:'OPERADOR DE COMPUTADOR COMPLETO', status:'MÉDIO', modules:1},
 {name:'NATALIE SANTA ANA COSTA', course:'OPERADOR DE COMPUTADOR ESSENCIAL', status:'CERTO', modules:0},
 {name:'SAMUEL FELIPPE BENTO', course:'ROTINAS ADMINISTRATIVAS', status:'CERTO', modules:0},
 {name:'DANIEL LUCAS CAMPINAS NOGUEIRA', course:'OPERADOR DE COMPUTADOR COMPLETO', status:'MÉDIO', modules:1}
];

function titleCase(str){return str.toLowerCase().replace(/(^|\s|')([a-záàâãéêíóôõúç])/g,(m,p,c)=>p+c.toUpperCase())}
function risk(s){ if(s.modules>=4) return 'alto'; if(s.modules>=2) return 'moderado'; if(s.modules===1) return 'preventivo'; return 'regular'; }
function riskLabel(r){return {alto:'Risco alto',moderado:'Risco moderado',preventivo:'Atenção preventiva',regular:'Regular'}[r]}
function statusClass(status){return status==='CERTO'?'certo':status==='MÉDIO'?'medio':'atrasado'}
function renderTable(data=students){
 const tbody=document.querySelector('#studentsTable tbody'); tbody.innerHTML='';
 data.forEach(s=>{const r=risk(s); const tr=document.createElement('tr'); tr.dataset.status=s.status; tr.dataset.risk=r; tr.innerHTML=`<td><strong>${titleCase(s.name)}</strong></td><td>${titleCase(s.course)}</td><td><span class="badge ${statusClass(s.status)}">${s.status==='CERTO'?'EM DIA':s.status}</span></td><td>${s.modules}</td><td><span class="risk-tag ${r}">${riskLabel(r)}</span></td>`; tbody.appendChild(tr);});
 document.getElementById('countPill').textContent=`${data.length} alunos`;
}
function renderRisk(){
 const list=document.getElementById('riskList');
 const ranked=students.filter(s=>s.modules>=2).sort((a,b)=>b.modules-a.modules);
 list.innerHTML=ranked.map((s,i)=>`<div class="risk-card ${s.modules>=4?'high':'medium'}"><span class="rank">${i+1}</span><div><b>${titleCase(s.name)}</b><span>${titleCase(s.course)}</span></div><span class="modules">${s.modules} módulos</span></div>`).join('');
 const prev=document.getElementById('preventiveList');
 prev.innerHTML=students.filter(s=>s.modules===1).map(s=>`<div class="student-chip">${titleCase(s.name)}</div>`).join('');
}
function filterTable(){
 const q=document.getElementById('searchInput').value.toLowerCase();
 const st=document.getElementById('statusFilter').value;
 const rf=document.getElementById('riskFilter').value;
 const filtered=students.filter(s=>{
   const hay=(s.name+' '+s.course+' '+s.status).toLowerCase();
   return (!q || hay.includes(q)) && (!st || s.status===st) && (!rf || risk(s)===rf);
 });
 renderTable(filtered);
}
function rowsHTML(data){return data.map(s=>`<tr><td>${titleCase(s.name)}</td><td>${titleCase(s.course)}</td><td>${s.status==='CERTO'?'Em dia':s.status}</td><td>${s.modules}</td></tr>`).join('')}
function buildReport(){
 const high=students.filter(s=>s.modules>=4).sort((a,b)=>b.modules-a.modules);
 const moderate=students.filter(s=>s.modules>=2 && s.modules<4).sort((a,b)=>b.modules-a.modules);
 const preventive=students.filter(s=>s.modules===1);
 const regular=students.filter(s=>s.modules===0);
 document.getElementById('printReport').innerHTML=`
  <div class="report-page report-cover"><img src="assets/logo-decole.jpeg"><h1>Relatório Pedagógico</h1><h2>Informática</h2><p>Professora Yasmin Vizeu</p><p>Fevereiro a Junho de 2026</p></div>
  <div class="report-page"><h2 class="report-title">Resumo Executivo</h2><p class="report-note">Este relatório apresenta a análise do acompanhamento pedagógico dos alunos de informática sob responsabilidade da professora Yasmin Vizeu, considerando os registros de fevereiro, março e junho de 2026.</p><div class="report-kpis"><div class="report-kpi"><span>Total</span><b>33</b></div><div class="report-kpi"><span>Em dia</span><b>16</b></div><div class="report-kpi"><span>Atenção</span><b>7</b></div><div class="report-kpi"><span>Atrasados</span><b>9</b></div><div class="report-kpi"><span>Redução</span><b>64%</b></div></div><h3>Evolução Semestral</h3><table class="report-table"><thead><tr><th>Período</th><th>Em dia</th><th>Atrasados</th></tr></thead><tbody><tr><td>Fevereiro</td><td>18</td><td>25</td></tr><tr><td>Março</td><td>26</td><td>18</td></tr><tr><td>Junho</td><td>16</td><td>9</td></tr></tbody></table><p class="report-note"><strong>Destaque:</strong> os casos de atraso pedagógico reduziram de 25 para 9 alunos no período analisado.</p></div>
  <div class="report-page"><h2 class="report-title">Observações</h2><p class="report-note"><strong>1. Evolução dos indicadores.</strong> Entre fevereiro e junho de 2026 foi observada uma redução significativa dos casos de atraso pedagógico. Os alunos classificados como atrasados passaram de 25 para 9, representando uma redução aproximada de 64% no período analisado.</p><p class="report-note"><strong>2. Efetividade das ações pedagógicas.</strong> Os métodos de acompanhamento aplicados pela equipe Decole ao longo do semestre, incluindo monitoramento individualizado, incentivo às reposições e acompanhamento contínuo da evolução dos alunos, têm demonstrado resultados positivos na redução dos atrasos e na regularização do progresso acadêmico.</p><p class="report-note">Os indicadores observados entre fevereiro e junho apontam uma melhora consistente nos níveis de acompanhamento e participação dos alunos, evidenciando a efetividade das estratégias adotadas pela instituição.</p><p class="report-note"><strong>3. Monitoramento contínuo.</strong> Apesar da melhora observada, ainda existe um grupo reduzido de alunos que demanda acompanhamento mais próximo devido ao acúmulo de módulos em atraso. Esses casos permanecem sendo monitorados individualmente para evitar evasão e favorecer a conclusão dos cursos.</p></div>
  <div class="report-page"><h2 class="report-title">Ranking de Risco</h2><h3>Risco alto</h3><table class="report-table"><thead><tr><th>Aluno</th><th>Curso</th><th>Módulos</th></tr></thead><tbody>${high.map(s=>`<tr><td>${titleCase(s.name)}</td><td>${titleCase(s.course)}</td><td>${s.modules}</td></tr>`).join('')}</tbody></table><h3>Risco moderado</h3><table class="report-table"><thead><tr><th>Aluno</th><th>Curso</th><th>Módulos</th></tr></thead><tbody>${moderate.map(s=>`<tr><td>${titleCase(s.name)}</td><td>${titleCase(s.course)}</td><td>${s.modules}</td></tr>`).join('')}</tbody></table></div>
  <div class="report-page"><h2 class="report-title">Atenção Preventiva e Situação Regular</h2><h3>Atenção preventiva</h3><ul class="report-list">${preventive.map(s=>`<li>${titleCase(s.name)}</li>`).join('')}</ul><h3>Alunos com situação regular</h3><ul class="report-list">${regular.map(s=>`<li>${titleCase(s.name)}</li>`).join('')}</ul></div>
  <div class="report-page"><h2 class="report-title">Base Completa de Junho 2026</h2><table class="report-table"><thead><tr><th>Aluno</th><th>Curso</th><th>Status</th><th>Módulos</th></tr></thead><tbody>${rowsHTML(students.slice(0,17))}</tbody></table></div>
  <div class="report-page"><h2 class="report-title">Base Completa de Junho 2026</h2><table class="report-table"><thead><tr><th>Aluno</th><th>Curso</th><th>Status</th><th>Módulos</th></tr></thead><tbody>${rowsHTML(students.slice(17))}</tbody></table><p class="report-small">Este relatório contempla exclusivamente os alunos acompanhados pela professora Yasmin Vizeu durante o período analisado. Alunos pertencentes às turmas de sábado, bem como alunos transferidos para os horários conduzidos pela professora Nathalia, não foram contabilizados neste relatório.</p><div class="report-sign">Professora Responsável: Yasmin Vizeu<br>Decole Nova Iguaçu</div></div>`;
}
function exportReport(){buildReport(); setTimeout(()=>window.print(),100)}
renderTable();renderRisk();buildReport();
