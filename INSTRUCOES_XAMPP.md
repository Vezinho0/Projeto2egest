# 🖥️ Instruções para Configurar o Servidor XAMPP (Versão Banco de Dados)

## 1. Download e Instalação (Caso não possua o XAMPP)

1. Acesse: [https://www.apachefriends.org/download.html](https://www.apachefriends.org/download.html)
2. Baixe a versão para **Windows** (com PHP e MySQL)
3. Execute o instalador e siga os passos (aceite os padrões)
4. Instale no caminho padrão: `C:\xampp`

## 2. Copiar a Dashboard

Copie a pasta `Projeto2egest` inteira para dentro do `htdocs` do XAMPP:

```
C:\xampp\htdocs\dashboard-energia\
    ├── index.html
    ├── styles.css
    ├── app.js
    ├── api.php
    └── init_db.php
```

## 3. Iniciar o Servidor (Apache e MySQL)

1. Abra o **XAMPP Control Panel** (atalho no Desktop ou em `C:\xampp\xampp-control.exe`)
2. Clique em **Start** ao lado de **Apache**
3. Clique em **Start** ao lado de **MySQL**
4. O status de ambos deve ficar **verde** na tela.

## 4. Inicializar o Banco de Dados (Passo Único)

Como agora o sistema utiliza um banco de dados real para salvar as informações de forma compartilhada na rede, você precisa criar as tabelas zeradas na primeira vez:

1. Abra o navegador no Servidor.
2. Acesse: [http://localhost/dashboard-energia/init_db.php](http://localhost/dashboard-energia/init_db.php)
3. Você verá uma mensagem de sucesso "Inicialização Completa! O Banco de Dados está configurado e vazio, pronto para uso."
4. Após isso, você pode fechar essa aba. As tabelas exclusivas do sistema foram criadas no MySQL.

## 5. Acessar a Dashboard

- **No próprio computador/servidor:** [http://localhost/dashboard-energia/](http://localhost/dashboard-energia/)
- **Na rede interna (pelos colaboradores):** `http://SEU_IP/dashboard-energia/`

### Como descobrir seu IP na rede:
Abra o terminal (CMD ou PowerShell) no Servidor e digite:
```powershell
ipconfig
```
Procure o **Endereço IPv4** (ex: `192.168.1.100`). Os outros computadores da rede acessam via:
```
http://192.168.1.100/dashboard-energia/
```

## 6. Liberar no Firewall (se necessário)

Para que outros computadores na rede acessem sem bloqueios:

1. Abra **Firewall do Windows** → **Configurações Avançadas**
2. **Regras de Entrada** → **Nova Regra**
3. Tipo: **Porta** → TCP → Portas **80** (Apache) e **3306** (MySQL)
4. Permitir conexão → Nome: `Servidor Dashboard XAMPP`

## 7. Uso da Dashboard na Rede
A partir de agora, o sistema é multi-usuário centralizado. Tudo que for adicionado, excluído ou arrastado (contas PDF) por qualquer colaborador na rede será salvo no Banco de Dados (`api.php`) do servidor, e aparecerá instantaneamente para todos os outros que atualizarem a página.
