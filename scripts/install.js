#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

console.log('🚀 Instalando integração Cursor API para n8n...\n');

// Verificar se o n8n está instalado
const n8nPath = process.env.N8N_CUSTOM_EXTENSIONS || path.join(process.cwd(), '..', 'n8n');

if (!fs.existsSync(n8nPath)) {
  console.log('❌ n8n não encontrado. Por favor, instale o n8n primeiro.');
  console.log('   npm install -g n8n');
  process.exit(1);
}

console.log('✅ n8n encontrado em:', n8nPath);

// Criar diretório de nós customizados se não existir
const customNodesPath = path.join(n8nPath, 'custom', 'nodes');
if (!fs.existsSync(customNodesPath)) {
  fs.mkdirSync(customNodesPath, { recursive: true });
  console.log('📁 Diretório de nós customizados criado');
}

// Copiar arquivos compilados
const distPath = path.join(__dirname, '..', 'dist');
const targetPath = path.join(customNodesPath, 'cursor-api');

if (fs.existsSync(distPath)) {
  // Copiar recursivamente
  copyRecursive(distPath, targetPath);
  console.log('📦 Arquivos copiados para:', targetPath);
} else {
  console.log('⚠️  Diretório dist não encontrado. Execute "npm run build" primeiro.');
}

console.log('\n🎉 Instalação concluída!');
console.log('📝 Próximos passos:');
console.log('   1. Reinicie o n8n');
console.log('   2. Configure as credenciais da API do Cursor');
console.log('   3. Comece a usar o nó Cursor em seus workflows');

function copyRecursive(src, dest) {
  if (!fs.existsSync(dest)) {
    fs.mkdirSync(dest, { recursive: true });
  }
  
  const entries = fs.readdirSync(src, { withFileTypes: true });
  
  for (let entry of entries) {
    const srcPath = path.join(src, entry.name);
    const destPath = path.join(dest, entry.name);
    
    if (entry.isDirectory()) {
      copyRecursive(srcPath, destPath);
    } else {
      fs.copyFileSync(srcPath, destPath);
    }
  }
}
