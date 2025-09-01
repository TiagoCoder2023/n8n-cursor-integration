# Integração da API do Cursor com n8n

Este projeto demonstra como integrar a API do Cursor no n8n, permitindo que você use as capacidades de IA do Cursor em seus workflows automatizados.

## 🚀 Funcionalidades

- **Chat com Cursor**: Envie mensagens e receba respostas do assistente de IA
- **Geração de Código**: Gere código baseado em descrições em linguagem natural
- **Revisão de Código**: Analise e melhore código existente
- **Configurações Avançadas**: Controle temperatura e tokens máximos

## 📋 Pré-requisitos

1. **n8n instalado** (versão 1.0 ou superior)
2. **Chave de API do Cursor** - Obtenha em [cursor.sh](https://cursor.sh)
3. **Node.js** (versão 18 ou superior)
4. **TypeScript** (para desenvolvimento)

## 🛠️ Instalação

### 1. Clone ou baixe este projeto

```bash
git clone https://github.com/TiagoCoder2023/n8n-cursor-integration.git
cd n8n-cursor-integration
```

### 2. Instale as dependências

```bash
npm install
```

### 3. Compile o projeto

```bash
npm run build
```

### 4. Configure no n8n

#### Opção A: Instalação Local
1. Copie a pasta `dist` para o diretório de nós customizados do n8n
2. Reinicie o n8n

#### Opção B: Desenvolvimento
1. Execute em modo de desenvolvimento:
```bash
npm run dev
```

## 🔧 Configuração

### 1. Configurar Credenciais

1. No n8n, vá para **Settings** > **Credentials**
2. Clique em **Add Credential**
3. Selecione **Cursor API**
4. Insira sua chave de API do Cursor
5. Salve as credenciais

### 2. Usar o Nó

1. Crie um novo workflow
2. Adicione o nó **Cursor** da seção **Transform**
3. Configure as credenciais
4. Escolha a operação desejada

## 📖 Como Usar

### Chat com Cursor

1. Selecione **Resource**: Chat
2. Selecione **Operation**: Send Message
3. Digite sua mensagem
4. Configure opções adicionais (opcional)

**Exemplo de mensagem:**
```
Explique como implementar autenticação JWT em Node.js
```

### Geração de Código

1. Selecione **Resource**: Code Generation
2. Selecione **Operation**: Generate Code
3. Descreva o código que você quer gerar
4. Escolha a linguagem de programação

**Exemplo de descrição:**
```
Crie uma função que valida CPF brasileiro
```

### Revisão de Código

1. Selecione **Resource**: Code Review
2. Selecione **Operation**: Review Code
3. Cole o código que você quer revisar

**Exemplo de código:**
```javascript
function calculateTotal(items) {
  let total = 0;
  for (let i = 0; i < items.length; i++) {
    total += items[i].price;
  }
  return total;
}
```

## ⚙️ Opções Avançadas

### Temperature
- **0.0 - 0.3**: Respostas mais determinísticas e focadas
- **0.4 - 0.7**: Equilíbrio entre criatividade e consistência
- **0.8 - 2.0**: Respostas mais criativas e variadas

### Max Tokens
- **100-500**: Respostas curtas
- **500-1000**: Respostas médias
- **1000-4000**: Respostas longas e detalhadas

## 🔄 Exemplo de Workflow

O arquivo `examples/workflow-cursor-example.json` contém um workflow completo que:

1. Envia uma mensagem para o Cursor
2. Gera código baseado em uma descrição
3. Revisa o código gerado
4. Notifica os resultados no Slack

### Importar o Workflow

1. No n8n, vá para **Workflows**
2. Clique em **Import from File**
3. Selecione o arquivo `workflow-cursor-example.json`
4. Configure as credenciais necessárias

## 🚨 Solução de Problemas

### Erro: "Credenciais não encontradas"
- Verifique se as credenciais do Cursor foram configuradas corretamente
- Confirme se a chave de API é válida

### Erro: "API não disponível"
- Verifique sua conexão com a internet
- Confirme se a URL base da API está correta
- Verifique se sua chave de API tem as permissões necessárias

### Resposta vazia ou incompleta
- Aumente o valor de `max_tokens`
- Verifique se a mensagem/descrição está clara
- Tente ajustar a `temperature`

## 📚 Recursos Adicionais

- [Documentação da API do Cursor](https://cursor.sh/docs/api)
- [Documentação do n8n](https://docs.n8n.io/)
- [Guia de Nós Customizados](https://docs.n8n.io/integrations/creating-nodes/)

## 🤝 Contribuindo

1. Fork o projeto
2. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo `LICENSE` para mais detalhes.

## 🆘 Suporte

Se você encontrar problemas ou tiver dúvidas:

1. Verifique a seção de solução de problemas
2. Consulte a documentação oficial
3. Abra uma issue no GitHub
4. Entre em contato com a comunidade n8n

---

**Nota**: Esta integração é um exemplo e pode precisar de ajustes dependendo das mudanças na API do Cursor. Sempre consulte a documentação oficial mais recente.
