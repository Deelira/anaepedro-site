/* Dados demo + persistência local. Em produção, trocar por banco (Supabase). */
const CP_KEY='casamento-presentes-v1';
const CP_DEFAULT={
 config:{noiva:'Ana',noivo:'Pedro',data:'2027-09-18T16:00:00',cidade:'Cajazeiras · PB',local:'Espaço Jardim das Flores',endereco:'Av. das Flores, 123 · Centro',pixChave:'ana.pedro.demo@exemplo.com',pixNome:'ANA E PEDRO DEMO',pixCidade:'CAJAZEIRAS',prazoRsvp:'18 de agosto de 2027'},
 presentes:[
  {id:'jantar',nome:'Jantar romântico na lua de mel',categoria:'Lua de mel',valor:350,cotas:10,recebidas:4,img:'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=900&q=80',desc:'Uma noite especial para celebrar o começo da vida a dois.'},
  {id:'hotel',nome:'Diária de hotel com vista para o mar',categoria:'Lua de mel',valor:600,cotas:10,recebidas:3,img:'https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=900&q=80',desc:'Acordar sem pressa, com o mar logo ali.'},
  {id:'passeio',nome:'Passeio de barco ao pôr do sol',categoria:'Lua de mel',valor:450,cotas:9,recebidas:2,img:'https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=900&q=80',desc:'Um fim de tarde para guardar na memória.'},
  {id:'sofa',nome:'Sofá da sala nova',categoria:'Casa nova',valor:1800,cotas:18,recebidas:7,img:'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=900&q=80',desc:'O cantinho dos filmes de domingo.'},
  {id:'geladeira',nome:'Geladeira da cozinha',categoria:'Casa nova',valor:2500,cotas:25,recebidas:9,img:'https://images.unsplash.com/photo-1571175443880-49e1d25b2bc5?auto=format&fit=crop&w=900&q=80',desc:'Para as primeiras receitas juntos.'},
  {id:'jogo-panelas',nome:'Jogo de panelas',categoria:'Casa nova',valor:420,cotas:7,recebidas:5,img:'https://images.unsplash.com/photo-1585515320310-259814833e62?auto=format&fit=crop&w=900&q=80',desc:'Almoço de família com cheiro de casa.'},
  {id:'cafe',nome:'Cafeteira espresso',categoria:'Casa nova',valor:380,cotas:8,recebidas:6,img:'https://images.unsplash.com/photo-1517914309068-f453e42d0f06?auto=format&fit=crop&w=900&q=80',desc:'Café passado na hora, todo dia.'},
  {id:'buque',nome:'Buquê da noiva',categoria:'O grande dia',valor:300,cotas:6,recebidas:2,img:'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=900&q=80',desc:'Flores para o momento mais esperado.'},
  {id:'bolo',nome:'Bolo do casamento',categoria:'O grande dia',valor:900,cotas:15,recebidas:8,img:'https://images.unsplash.com/photo-1535254973040-607b474cb50d?auto=format&fit=crop&w=900&q=80',desc:'O doce que fecha a festa com chave de ouro.'},
  {id:'fotografia',nome:'Álbum de fotografias',categoria:'O grande dia',valor:1200,cotas:12,recebidas:4,img:'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=900&q=80',desc:'As lembranças do dia, guardadas para sempre.'},
  {id:'livre',nome:'Presente livre',categoria:'Contribuição',valor:0,cotas:0,recebidas:0,img:'https://images.unsplash.com/photo-1513201099705-a9746e1e201f?auto=format&fit=crop&w=900&q=80',desc:'Você escolhe o valor. Todo carinho conta.'}
 ],
 /* Lista fechada pelos noivos: cada convite ja vem com os acompanhantes
    nomeados. O convidado nao escolhe quantos leva: so confirma, entre
    os nomes do convite dele, quem vai. */
 convidados:[
  {id:'cv-mariana',nome:'Mariana Souza',acompanhantes:['Rafael Souza'],confirmacao:{presenca:'sim',quemVai:['Mariana Souza','Rafael Souza'],pedidoId:'AP-1001',atualizadoEm:'2026-12-10T14:20:00'}},
  {id:'cv-carlos',nome:'Carlos Lima',acompanhantes:[],confirmacao:{presenca:'sim',quemVai:['Carlos Lima'],pedidoId:'AP-1002',atualizadoEm:'2026-12-14T19:05:00'}},
  {id:'cv-juliana',nome:'Juliana Almeida',acompanhantes:['Marcos Almeida','Lia Almeida'],confirmacao:null},
  {id:'cv-roberto',nome:'Roberto Ferreira',acompanhantes:['Cláudia Ferreira'],confirmacao:null},
  {id:'cv-beatriz',nome:'Beatriz Santos',acompanhantes:[],confirmacao:null}
 ],
 pedidos:[
  {id:'AP-1001',conviteId:'cv-mariana',nome:'Mariana Souza',identificadoPor:'Mariana Souza',whats:'(83) 99999-0001',presenca:'sim',quemVai:['Mariana Souza','Rafael Souza'],acompanhantes:1,itens:[{nome:'Jantar romântico na lua de mel',qtd:1,valor:35}],total:35,mensagem:'Que vocês sejam muito felizes!',status:'confirmado',criadoEm:'2026-12-10T14:20:00'},
  {id:'AP-1002',conviteId:'cv-carlos',nome:'Carlos Lima',identificadoPor:'Carlos Lima',whats:'(83) 99999-0002',presenca:'sim',quemVai:['Carlos Lima'],acompanhantes:0,itens:[{nome:'Sofá da sala nova',qtd:2,valor:200}],total:200,mensagem:'',status:'aguardando',criadoEm:'2026-12-14T19:05:00'}
 ]
};
function cpLoad(){try{const r=localStorage.getItem(CP_KEY);if(r){const d=JSON.parse(r);
 /* migracao: dados salvos antes da lista de convidados ganham a lista demo */
 if(!Array.isArray(d.convidados))d.convidados=JSON.parse(JSON.stringify(CP_DEFAULT.convidados));
 return d}}catch(e){} return JSON.parse(JSON.stringify(CP_DEFAULT))}
function cpSave(d){localStorage.setItem(CP_KEY,JSON.stringify(d))}
const cpBRL=v=>v.toLocaleString('pt-BR',{style:'currency',currency:'BRL'});
const cpEsc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
/* Pix copia-e-cola (BR Code estático) */
function cpPixPayload(chave,nome,cidade,valor,txid){
 const f=(id,v)=>id+String(v.length).padStart(2,'0')+v;
 const gui=f('00','br.gov.bcb.pix')+f('01',chave);
 let p=f('00','01')+f('26',gui)+f('52','0000')+f('53','986');
 if(valor>0)p+=f('54',valor.toFixed(2));
 p+=f('58','BR')+f('59',nome.slice(0,25).toUpperCase())+f('60',cidade.slice(0,15).toUpperCase())+f('62',f('05',(txid||'***').slice(0,25)))+'6304';
 let crc=0xFFFF;for(let i=0;i<p.length;i++){crc^=p.charCodeAt(i)<<8;for(let j=0;j<8;j++)crc=(crc&0x8000)?((crc<<1)^0x1021):(crc<<1);crc&=0xFFFF}
 return p+crc.toString(16).toUpperCase().padStart(4,'0');
}
