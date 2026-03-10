# 🚀 Servidor Local em Node.js (Sem Apache)

A migração foi concluida! Agora o seu projeto pode rodar no seu próprio servidor Web NodeJS independente do Apache do XAMPP (embora ainda usando o banco MySQL dele).

## 1. Primeiros Passos de Configuração
Como o Node não vem "embutido" num XAMPP como o PHP, nós o administramos pelo terminal na pasta do projeto.

1. Abra o Node.js/Prompt de Comando na pasta deste projeto.
2. Certifique-se de que os pacotes estão instalados rodando:
```bash
npm install
```

## 2. Inicializando o Banco de Dados (Uma única vez)
Para criar as tabelas no MySQL (que precisa estar **Iniciado** no XAMPP):
```bash
node init_db.js
```
*Isto irá zerar todas as tabelas caso já existissem.*

## 3. Rodando o Servidor 
Sempre que o servidor precisar estar ativo para você ou a empresa, rode:
```bash
node server.js
```
Aparecerá a mensagem indicando a porta e como acessá-la: `Servidor Dashboard rodando em http://localhost:3000`.

## 4. Acessando a Dashboard
No navegador do seu PC: [http://localhost:3000](http://localhost:3000)

**Na Rede:**
No navegador de outros PCs da mesma rede (substituindo pelo IP do computador onde o script roda):
`http://192.168.0.X:3000`
