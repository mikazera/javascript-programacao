// Registro honesto de progresso
function resumo(itens){return {total:itens.length,feitos:itens.filter(i=>i.feito).length};}
console.log(resumo([{feito:true},{feito:false}]));
