module.exports = {
  // Configuração para desenvolvimento local
  development: {
    nodes: {
      include: ['./src/nodes/**/*.node.ts'],
    },
    credentials: {
      include: ['./src/credentials/**/*.credentials.ts'],
    },
  },
  
  // Configuração para produção
  production: {
    nodes: {
      include: ['./dist/nodes/**/*.js'],
    },
    credentials: {
      include: ['./dist/credentials/**/*.js'],
    },
  },
};
