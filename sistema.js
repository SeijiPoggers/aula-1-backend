//importar o módulo 'os' (Operating System / AKA Sistema Operacional).
//Este módulo nos dá acesso a  informações do sistema operacional
const os = require('os');
const colors = require('colors');

//Exibir Título Bonito
console.log('=== 🖥️ INFORMAÇÕES DO SISTEMA ==='.rainbow);
console.log(''); //Linha em branco para fazer a separação estética.

//Mostrar a plataforma (Windows = win32, MAC = darwin, Linux = linux)
console.log('🖥️ Plataforma:', process.platform);

//Mostrar se é 32 ou 64 bits
console.log('⚙️ Arquitetura:', process.arch);

//Mostrar qual a versão do Node.js está instalada
console.log('🟢 Versão do Node.js:', process.version);

//Mostrar em qual pasta estamos executando o script
console.log('📁 Diretório atual:', process.cwd());

//Mostrar qual usuário está logado
console.log('👤 Usuário:', os.userInfo().username);

//Calcular e mostrar a memória RAM total em GB
//os.totalmem() retorna bytes, então dividimos por 1024 três vezes para chegar em GB
const memoriaGB = Math.round(os.totalmem() / 1024 / 1024 / 1024);
console.log('💾 Memória Total:', memoriaGB + ' GB');

console.log(''); //Linha em Branco 
console.log('✅ Análise do sistema concluída!');