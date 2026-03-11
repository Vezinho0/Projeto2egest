/* ============================================
   DASHBOARD CONTAS DE CONSUMO - APP.JS
   Single unified year filter per page
   Toda a estrutura HTML é gerada via JS
   ============================================ */

// ============ BUILD HTML ============
function buildHTML() {
    return `
    <!-- Sidebar -->
    <aside class="sidebar" id="sidebar">
        <div class="sidebar-header">
            <div class="logo">
                <div class="logo-icon">⚙</div>
                <div class="logo-text">
                    <h1>Consumo</h1>
                    <span>Dashboard 2025</span>
                </div>
            </div>
        </div>
        <nav class="sidebar-nav">
            <button class="nav-btn active" data-section="overview" id="nav-overview">
                <span class="nav-icon">📊</span>
                <span class="nav-label">Visão Geral</span>
            </button>
            <button class="nav-btn" data-section="energia" id="nav-energia">
                <span class="nav-icon">⚡</span>
                <span class="nav-label">Energia (Light)</span>
            </button>
            <button class="nav-btn" data-section="agua" id="nav-agua">
                <span class="nav-icon">💧</span>
                <span class="nav-label">Água</span>
            </button>
            <button class="nav-btn" data-section="glp-cozinha" id="nav-glp-cozinha">
                <span class="nav-icon">🔥</span>
                <span class="nav-label">GLP Cozinha</span>
            </button>
            <button class="nav-btn" data-section="glp-empilhadeira" id="nav-glp-empilhadeira">
                <span class="nav-icon">🏗️</span>
                <span class="nav-label">GLP Empilhadeira</span>
            </button>
            <button class="nav-btn" data-section="oleo" id="nav-oleo">
                <span class="nav-icon">⛽</span>
                <span class="nav-label">Óleo Gerador</span>
            </button>
            <button class="nav-btn" data-section="impressoes" id="nav-impressoes">
                <span class="nav-icon">🖨️</span>
                <span class="nav-label">Impressões</span>
            </button>
        </nav>
        <div class="sidebar-footer">
            <p>Última atualização</p>
            <p class="date">Março 2025</p>
        </div>
    </aside>

    <!-- Mobile Header -->
    <header class="mobile-header" id="mobileHeader">
        <button class="hamburger" id="hamburger">
            <span></span><span></span><span></span>
        </button>
        <h1>Consumo Dashboard</h1>
    </header>

    <!-- Overlay for mobile sidebar -->
    <div class="sidebar-overlay" id="sidebarOverlay"></div>

    <!-- Main Content -->
    <main class="main-content" id="mainContent">

        <!-- ========== VISÃO GERAL ========== -->
        <section class="section active" id="section-overview">
            <div class="section-header">
                <h2>📊 Visão Geral de Consumos</h2>
                <p class="section-subtitle">Resumo consolidado de todas as categorias</p>
                <select class="year-select page-filter" id="overviewPageYear"></select>
                <div class="dropdown-relatorios" id="dropdown-overview">
                    <button class="btn-relatorios" id="btn-relatorios-overview">📊 Relatórios ▾</button>
                    <div class="dropdown-menu" id="dropdown-menu-overview">
                        <button class="dropdown-item" id="btn-print-overview">🖨️ Imprimir Relatório</button>
                    </div>
                </div>
            </div>
            <div class="kpi-grid overview-grid" id="overviewKpis"></div>
            <div class="charts-row">
                <div class="chart-card large">
                    <div class="chart-header">
                        <h3>Evolução Mensal por Categoria (R$)</h3>
                    </div>
                    <div class="chart-body">
                        <canvas id="overviewBarChart"></canvas>
                    </div>
                </div>
            </div>
        </section>

        <!-- ========== ENERGIA ========== -->
        <section class="section" id="section-energia">
            <!-- Visão Principal Anual -->
            <div id="energiaMainContainer">
            <div class="section-header">
                <h2>⚡ Energia Elétrica (Light)</h2>
                <p class="section-subtitle">Consumo em kWh e custos em R$</p>
                <select class="year-select page-filter" id="energiaPageYear"></select>
                <button class="btn-import-pdf" id="btn-import-pdf" style="display:none">📄 Importar Conta PDF</button>
                <div class="dropdown-relatorios" id="dropdown-energia">
                    <button class="btn-relatorios" id="btn-relatorios-energia">📊 Relatórios ▾</button>
                    <div class="dropdown-menu" id="dropdown-menu-energia">
                        <button class="dropdown-item" id="btn-export-energia">📥 Exportar CSV</button>
                        <button class="dropdown-item" id="btn-print-energia">🖨️ Imprimir Relatório</button>
                    </div>
                </div>
                <input type="file" id="pdfFileInput" accept=".pdf" style="display:none">
            </div>
            <!-- PDF Upload Drop Zone -->
            <div class="pdf-upload-zone" id="pdfUploadZone" style="display:none">
                <div class="pdf-upload-icon">📄</div>
                <p class="pdf-upload-text">Arraste a conta de energia Light (PDF) aqui</p>
                <p class="pdf-upload-subtext">ou clique no botão "Importar Conta PDF" acima</p>
                <div class="pdf-upload-status" id="pdfUploadStatus"></div>
            </div>
            <div class="kpi-grid" id="energiaKpis"></div>
            <div class="charts-row">
                <div class="chart-card">
                    <div class="chart-header"><h3>Custo Mensal (R$)</h3></div>
                    <div class="chart-body"><canvas id="energiaCostChart"></canvas></div>
                </div>
                <div class="chart-card">
                    <div class="chart-header"><h3>Consumo kWh</h3></div>
                    <div class="chart-body"><canvas id="energiaKwhChart"></canvas></div>
                </div>
            </div>
            <div class="chart-card" style="margin-bottom: 20px;">
                <div class="chart-header">
                    <h3>Acompanhamento de Metas e Média Realizada</h3>
                    <button class="btn-metas-inline" id="btn-metas-energia">🎯 Definir Metas</button>
                </div>
                <div class="chart-body" id="energiaMetasCardBody" style="padding: 20px; overflow-x: auto;"></div>
            </div>
            <div class="table-card">
                <div class="table-header">
                    <h3>Registros</h3>
                    <button class="btn-add" id="btn-add-energia">+ Novo Registro</button>
                </div>
                <div class="table-wrapper">
                    <table id="energiaTable">
                        <thead>
                            <tr class="search-row border-bottom-0">
                                <th colspan="7" style="padding-top: 12px; padding-bottom: 0; border: none;">
                                    <input type="text" class="page-filter"
                                        style="width: 100%; border-radius: 6px; padding: 8px 12px;"
                                        placeholder="🔍 Digite para filtrar registros nesta tabela..."
                                        id="filter-energiaTable">
                                </th>
                            </tr>
                            <tr>
                                <th data-table="energiaTable" data-col="0" data-numeric="false" style="cursor:pointer" title="Clique para ordenar">Mês</th>
                                <th data-table="energiaTable" data-col="1" data-numeric="true" style="cursor:pointer" title="Clique para ordenar">Ano</th>
                                <th data-table="energiaTable" data-col="2" data-numeric="true" style="cursor:pointer" title="Clique para ordenar">Valor (R$)</th>
                                <th data-table="energiaTable" data-col="3" data-numeric="true" style="cursor:pointer" title="Clique para ordenar">kWh</th>
                                <th data-table="energiaTable" data-col="4" data-numeric="true" style="cursor:pointer" title="Clique para ordenar">Dias</th>
                                <th data-table="energiaTable" data-col="5" data-numeric="true" style="cursor:pointer" title="Clique para ordenar">R$/kWh</th>
                                <th>Ações</th>
                            </tr>
                        </thead>
                        <tbody></tbody>
                    </table>
                </div>
            </div>
            </div> <!-- Fim de energiaMainContainer -->

            <!-- Visão Detalhada: Gerenciador de Faturas do Mês -->
            <div id="energiaFaturasContainer" style="display: none; animation: fadeIn 0.3s ease-out;">
                <div class="section-header">
                    <div>
                        <h2>📁 Faturas de <span id="faturasMesLabel">Mês/Ano</span></h2>
                        <p class="section-subtitle">Gerenciamento de contas e múltiplas faturas deste mês</p>
                    </div>
                    <button class="btn-add" id="btn-back-energia" style="background-color: #64748b;">⬅ Voltar para Resumo Anual</button>
                    <button class="btn-add" id="btn-add-fatura" style="margin-left:auto;">+ Adicionar Fatura / Conta</button>
                </div>
                
                <div class="kpi-grid">
                    <div class="kpi-card" style="background: linear-gradient(135deg, rgba(59, 130, 246, 0.1) 0%, rgba(59, 130, 246, 0) 100%);">
                        <div class="kpi-title">TOTAL NESTE MÊS (R$)</div>
                        <div class="kpi-value" id="faturasValorTotalKPI">R$ 0,00</div>
                    </div>
                    <div class="kpi-card" style="background: linear-gradient(135deg, rgba(16, 185, 129, 0.1) 0%, rgba(16, 185, 129, 0) 100%);">
                        <div class="kpi-title">TOTAL NESTE MÊS (kWh)</div>
                        <div class="kpi-value" id="faturasKwhTotalKPI">0</div>
                    </div>
                </div>

                <div class="table-card">
                    <div class="table-header"><h3>Lista de Contas/Faturas</h3></div>
                    <div class="table-wrapper">
                        <table id="faturasTable">
                            <thead>
                                <tr>
                                    <th>Criação</th>
                                    <th>Fornecedor</th>
                                    <th>Valor (R$)</th>
                                    <th>kWh</th>
                                    <th>Comprovante</th>
                                    <th>Ações</th>
                                </tr>
                            </thead>
                            <tbody></tbody>
                        </table>
                    </div>
                </div>
            </div> <!-- Fim de energiaFaturasContainer -->
        </section>

        <!-- ========== ÁGUA ========== -->
        <section class="section" id="section-agua">
            <div class="section-header">
                <h2>💧 Água</h2>
                <p class="section-subtitle">Consumo em m³ e custos</p>
                <select class="year-select page-filter" id="aguaPageYear"></select>
                <div class="dropdown-relatorios" id="dropdown-agua">
                    <button class="btn-relatorios" id="btn-relatorios-agua">📊 Relatórios ▾</button>
                    <div class="dropdown-menu" id="dropdown-menu-agua">
                        <button class="dropdown-item" id="btn-export-agua">📥 Exportar CSV</button>
                        <button class="dropdown-item" id="btn-print-agua">🖨️ Imprimir Relatório</button>
                    </div>
                </div>
                <input type="file" id="aguaPdfFileInput" accept=".pdf" style="display:none">
            </div>
            <div class="kpi-grid" id="aguaKpis"></div>
            <div class="charts-row">
                <div class="chart-card">
                    <div class="chart-header"><h3>Custo Mensal (R$)</h3></div>
                    <div class="chart-body"><canvas id="aguaCostChart"></canvas></div>
                </div>
                <div class="chart-card">
                    <div class="chart-header"><h3>Consumo Mensal (m³)</h3></div>
                    <div class="chart-body"><canvas id="aguaM3Chart"></canvas></div>
                </div>
            </div>
            <div class="chart-card" style="margin-bottom: 20px;">
                <div class="chart-header">
                    <h3>Acompanhamento de Metas e Média Realizada</h3>
                    <button class="btn-metas-inline" id="btn-metas-agua">🎯 Definir Metas</button>
                </div>
                <div class="chart-body" id="aguaMetasCardBody" style="padding: 20px; overflow-x: auto;"></div>
            </div>
            <div class="table-card">
                <div class="table-header">
                    <h3>Registros</h3>
                    <div>
                        <button class="btn-add" id="btn-import-agua-pdf" style="margin-right: 10px;">📄 Importar Conta PDF</button>
                        <button class="btn-add" id="btn-add-agua">+ Novo Registro</button>
                    </div>
                </div>
                <div class="table-wrapper">
                    <table id="aguaTable">
                        <thead>
                            <tr class="search-row border-bottom-0">
                                <th colspan="8" style="padding-top: 12px; padding-bottom: 0; border: none;">
                                    <input type="text" class="page-filter"
                                        style="width: 100%; border-radius: 6px; padding: 8px 12px;"
                                        placeholder="🔍 Digite para filtrar registros nesta tabela..."
                                        id="filter-aguaTable">
                                </th>
                            </tr>
                            <tr>
                                <th data-table="aguaTable" data-col="0" data-numeric="false" style="cursor:pointer" title="Clique para ordenar">Mês</th>
                                <th data-table="aguaTable" data-col="1" data-numeric="true" style="cursor:pointer" title="Clique para ordenar">Ano</th>
                                <th data-table="aguaTable" data-col="2" data-numeric="true" style="cursor:pointer" title="Clique para ordenar">Consumo (m³)</th>
                                <th data-table="aguaTable" data-col="3" data-numeric="true" style="cursor:pointer" title="Clique para ordenar">Valor (R$)</th>
                                <th data-table="aguaTable" data-col="4" data-numeric="true" style="cursor:pointer" title="Clique para ordenar">Dias</th>
                                <th data-table="aguaTable" data-col="5" data-numeric="true" style="cursor:pointer" title="Clique para ordenar">m³/dia</th>
                                <th data-table="aguaTable" data-col="6" data-numeric="true" style="cursor:pointer" title="Clique para ordenar">R$/m³</th>
                                <th>Ações</th>
                            </tr>
                        </thead>
                        <tbody></tbody>
                    </table>
                </div>
            </div>
        </section>

        <!-- ========== GLP COZINHA ========== -->
        <section class="section" id="section-glp-cozinha">
            <div class="section-header">
                <h2>🔥 GLP Cozinha</h2>
                <p class="section-subtitle">Gás liquefeito de petróleo - Cozinha</p>
                <select class="year-select page-filter" id="glpCozinhaPageYear"></select>
                <div class="dropdown-relatorios" id="dropdown-glpCozinha">
                    <button class="btn-relatorios" id="btn-relatorios-glpCozinha">📊 Relatórios ▾</button>
                    <div class="dropdown-menu" id="dropdown-menu-glpCozinha">
                        <button class="dropdown-item" id="btn-export-glpCozinha">📥 Exportar CSV</button>
                        <button class="dropdown-item" id="btn-print-glp-cozinha">🖨️ Imprimir Relatório</button>
                    </div>
                </div>
            </div>
            <div class="kpi-grid" id="glpCozinhaKpis"></div>
            <div class="charts-row">
                <div class="chart-card">
                    <div class="chart-header"><h3>Custo por Abastecimento (R$)</h3></div>
                    <div class="chart-body"><canvas id="glpCozinhaCostChart"></canvas></div>
                </div>
                <div class="chart-card">
                    <div class="chart-header"><h3>Quantidade por Abastecimento (Kg)</h3></div>
                    <div class="chart-body"><canvas id="glpCozinhaQtdChart"></canvas></div>
                </div>
            </div>
            <div class="table-card">
                <div class="table-header">
                    <h3>Registros</h3>
                    <button class="btn-add" id="btn-add-glpCozinha">+ Novo Registro</button>
                </div>
                <div class="table-wrapper">
                    <table id="glpCozinhaTable">
                        <thead>
                            <tr class="search-row border-bottom-0">
                                <th colspan="9" style="padding-top: 12px; padding-bottom: 0; border: none;">
                                    <input type="text" class="page-filter"
                                        style="width: 100%; border-radius: 6px; padding: 8px 12px;"
                                        placeholder="🔍 Digite para filtrar registros nesta tabela..."
                                        id="filter-glpCozinhaTable">
                                </th>
                            </tr>
                            <tr>
                                <th data-table="glpCozinhaTable" data-col="0" data-numeric="false" style="cursor:pointer" title="Clique para ordenar">Data</th>
                                <th data-table="glpCozinhaTable" data-col="1" data-numeric="false" style="cursor:pointer" title="Clique para ordenar">Empresa</th>
                                <th data-table="glpCozinhaTable" data-col="2" data-numeric="false" style="cursor:pointer" title="Clique para ordenar">NF</th>
                                <th data-table="glpCozinhaTable" data-col="3" data-numeric="true" style="cursor:pointer" title="Clique para ordenar">Qtd (Kg)</th>
                                <th data-table="glpCozinhaTable" data-col="4" data-numeric="false" style="cursor:pointer" title="Clique para ordenar">Espécie</th>
                                <th data-table="glpCozinhaTable" data-col="5" data-numeric="true" style="cursor:pointer" title="Clique para ordenar">Valor (R$)</th>
                                <th data-table="glpCozinhaTable" data-col="6" data-numeric="true" style="cursor:pointer" title="Clique para ordenar">Dias</th>
                                <th data-table="glpCozinhaTable" data-col="7" data-numeric="true" style="cursor:pointer" title="Clique para ordenar">R$/Kg</th>
                                <th>Ações</th>
                            </tr>
                        </thead>
                        <tbody></tbody>
                    </table>
                </div>
            </div>
        </section>

        <!-- ========== GLP EMPILHADEIRA ========== -->
        <section class="section" id="section-glp-empilhadeira">
            <div class="section-header">
                <h2>🏗️ GLP Empilhadeira</h2>
                <p class="section-subtitle">Gás liquefeito de petróleo - Empilhadeira</p>
                <select class="year-select page-filter" id="glpEmpilhadeiraPageYear"></select>
                <div class="dropdown-relatorios" id="dropdown-glpEmpilhadeira">
                    <button class="btn-relatorios" id="btn-relatorios-glpEmpilhadeira">📊 Relatórios ▾</button>
                    <div class="dropdown-menu" id="dropdown-menu-glpEmpilhadeira">
                        <button class="dropdown-item" id="btn-print-glp-empilhadeira">🖨️ Imprimir Relatório</button>
                    </div>
                </div>
            </div>
            <div class="kpi-grid" id="glpEmpilhadeiraKpis"></div>
            <div class="charts-row">
                <div class="chart-card">
                    <div class="chart-header"><h3>Custo por Abastecimento (R$)</h3></div>
                    <div class="chart-body"><canvas id="glpEmpilhadeiraCostChart"></canvas></div>
                </div>
                <div class="chart-card">
                    <div class="chart-header"><h3>Preço R$/Kg ao longo do tempo</h3></div>
                    <div class="chart-body"><canvas id="glpEmpilhadeiraPriceChart"></canvas></div>
                </div>
            </div>
            <div class="table-card">
                <div class="table-header">
                    <h3>Registros</h3>
                    <button class="btn-add" id="btn-add-glpEmpilhadeira">+ Novo Registro</button>
                </div>
                <div class="table-wrapper">
                    <table id="glpEmpilhadeiraTable">
                        <thead>
                            <tr class="search-row border-bottom-0">
                                <th colspan="10" style="padding-top: 12px; padding-bottom: 0; border: none;">
                                    <input type="text" class="page-filter"
                                        style="width: 100%; border-radius: 6px; padding: 8px 12px;"
                                        placeholder="🔍 Digite para filtrar registros nesta tabela..."
                                        id="filter-glpEmpilhadeiraTable">
                                </th>
                            </tr>
                            <tr>
                                <th data-table="glpEmpilhadeiraTable" data-col="0" data-numeric="false" style="cursor:pointer" title="Clique para ordenar">Data</th>
                                <th data-table="glpEmpilhadeiraTable" data-col="1" data-numeric="false" style="cursor:pointer" title="Clique para ordenar">Empresa</th>
                                <th data-table="glpEmpilhadeiraTable" data-col="2" data-numeric="false" style="cursor:pointer" title="Clique para ordenar">NF</th>
                                <th data-table="glpEmpilhadeiraTable" data-col="3" data-numeric="false" style="cursor:pointer" title="Clique para ordenar">Espécie</th>
                                <th data-table="glpEmpilhadeiraTable" data-col="4" data-numeric="true" style="cursor:pointer" title="Clique para ordenar">Qtd (Kg)</th>
                                <th data-table="glpEmpilhadeiraTable" data-col="5" data-numeric="true" style="cursor:pointer" title="Clique para ordenar">Valor (R$)</th>
                                <th data-table="glpEmpilhadeiraTable" data-col="6" data-numeric="true" style="cursor:pointer" title="Clique para ordenar">Dias</th>
                                <th data-table="glpEmpilhadeiraTable" data-col="7" data-numeric="true" style="cursor:pointer" title="Clique para ordenar">Qtd</th>
                                <th data-table="glpEmpilhadeiraTable" data-col="8" data-numeric="true" style="cursor:pointer" title="Clique para ordenar">R$/Kg</th>
                                <th>Ações</th>
                            </tr>
                        </thead>
                        <tbody></tbody>
                    </table>
                </div>
            </div>
        </section>

        <!-- ========== ÓLEO GERADOR ========== -->
        <section class="section" id="section-oleo">
            <div class="section-header">
                <h2>⛽ Óleo Gerador</h2>
                <p class="section-subtitle">Abastecimento de óleo para gerador</p>
                <select class="year-select page-filter" id="oleoPageYear"></select>
                <div class="dropdown-relatorios" id="dropdown-oleo">
                    <button class="btn-relatorios" id="btn-relatorios-oleo">📊 Relatórios ▾</button>
                    <div class="dropdown-menu" id="dropdown-menu-oleo">
                        <button class="dropdown-item" id="btn-export-oleo">📥 Exportar CSV</button>
                        <button class="dropdown-item" id="btn-print-oleo">🖨️ Imprimir Relatório</button>
                    </div>
                </div>
            </div>
            <div class="kpi-grid" id="oleoKpis"></div>
            <div class="charts-row">
                <div class="chart-card">
                    <div class="chart-header"><h3>Valor por Abastecimento (R$)</h3></div>
                    <div class="chart-body"><canvas id="oleoCostChart"></canvas></div>
                </div>
                <div class="chart-card">
                    <div class="chart-header"><h3>Horas de Funcionamento</h3></div>
                    <div class="chart-body"><canvas id="oleoHoursChart"></canvas></div>
                </div>
            </div>
            <div class="table-card">
                <div class="table-header">
                    <h3>Registros</h3>
                    <button class="btn-add" id="btn-add-oleo">+ Novo Registro</button>
                </div>
                <div class="table-wrapper">
                    <table id="oleoTable">
                        <thead>
                            <tr class="search-row border-bottom-0">
                                <th colspan="8" style="padding-top: 12px; padding-bottom: 0; border: none;">
                                    <input type="text" class="page-filter"
                                        style="width: 100%; border-radius: 6px; padding: 8px 12px;"
                                        placeholder="🔍 Digite para filtrar registros nesta tabela..."
                                        id="filter-oleoTable">
                                </th>
                            </tr>
                            <tr>
                                <th data-table="oleoTable" data-col="0" data-numeric="false" style="cursor:pointer" title="Clique para ordenar">Data</th>
                                <th data-table="oleoTable" data-col="1" data-numeric="false" style="cursor:pointer" title="Clique para ordenar">Fornecedor</th>
                                <th data-table="oleoTable" data-col="2" data-numeric="true" style="cursor:pointer" title="Clique para ordenar">Quantidade</th>
                                <th data-table="oleoTable" data-col="3" data-numeric="true" style="cursor:pointer" title="Clique para ordenar">Valor (R$)</th>
                                <th data-table="oleoTable" data-col="4" data-numeric="true" style="cursor:pointer" title="Clique para ordenar">Horas Func.</th>
                                <th data-table="oleoTable" data-col="5" data-numeric="true" style="cursor:pointer" title="Clique para ordenar">Consumo Litros</th>
                                <th data-table="oleoTable" data-col="6" data-numeric="true" style="cursor:pointer" title="Clique para ordenar">Desp. Gerador</th>
                                <th>Ações</th>
                            </tr>
                        </thead>
                        <tbody></tbody>
                    </table>
                </div>
            </div>
        </section>

        <!-- ========== IMPRESSÕES ========== -->
        <section class="section" id="section-impressoes">
            <div class="section-header">
                <h2>🖨️ Impressões</h2>
                <p class="section-subtitle">Controle de impressões por setor</p>
                <select class="year-select page-filter" id="impressoesPageYear"></select>
                <select class="year-select page-filter" id="impressoesSectorFilter" style="min-width: 160px;"><option value="todos">Todos os Setores</option></select>
                <select class="year-select page-filter" id="impressoesTypeFilter" style="min-width: 140px;">
                    <option value="todas">Todas</option>
                    <option value="colorida">Colorida</option>
                    <option value="pb">Preto e Branco</option>
                </select>
                <div class="dropdown-relatorios" id="dropdown-impressoes">
                    <button class="btn-relatorios" id="btn-relatorios-impressoes">📊 Relatórios ▾</button>
                    <div class="dropdown-menu" id="dropdown-menu-impressoes">
                        <button class="dropdown-item" id="btn-export-impressoes">📥 Exportar CSV</button>
                        <button class="dropdown-item" id="btn-print-impressoes">🖨️ Imprimir Relatório</button>
                    </div>
                </div>
            </div>
            <div class="kpi-grid" id="impressoesKpis"></div>
            <div class="charts-row">
                <div class="chart-card">
                    <div class="chart-header"><h3>Evolução Mensal: Impressões vs Custo</h3></div>
                    <div class="chart-body"><canvas id="impressoesMonthChart"></canvas></div>
                </div>
                <div class="chart-card">
                    <div class="chart-header"><h3>Impressões por Setor</h3></div>
                    <div class="chart-body"><canvas id="impressoesSectorChart"></canvas></div>
                </div>
            </div>
            <div class="table-card">
                <div class="table-header">
                    <h3>Registros</h3>
                    <button class="btn-add" id="btn-add-impressoes">+ Novo Registro</button>
                </div>
                <div class="table-wrapper">
                    <table id="impressoesTable">
                        <thead>
                            <tr class="search-row border-bottom-0">
                                <th colspan="8" style="padding-top: 12px; padding-bottom: 0; border: none;">
                                    <input type="text" class="page-filter"
                                        style="width: 100%; border-radius: 6px; padding: 8px 12px;"
                                        placeholder="🔍 Digite para filtrar registros nesta tabela..."
                                        id="filter-impressoesTable">
                                </th>
                            </tr>
                            <tr>
                                <th data-table="impressoesTable" data-col="0" data-numeric="false" style="cursor:pointer" title="Clique para ordenar">Setor</th>
                                <th data-table="impressoesTable" data-col="1" data-numeric="false" style="cursor:pointer" title="Clique para ordenar">Mês</th>
                                <th data-table="impressoesTable" data-col="2" data-numeric="true" style="cursor:pointer" title="Clique para ordenar">Ano</th>
                                <th data-table="impressoesTable" data-col="3" data-numeric="true" style="cursor:pointer" title="Clique para ordenar">Colorida</th>
                                <th data-table="impressoesTable" data-col="4" data-numeric="true" style="cursor:pointer" title="Clique para ordenar">P&B</th>
                                <th data-table="impressoesTable" data-col="5" data-numeric="true" style="cursor:pointer" title="Clique para ordenar">Total</th>
                                <th data-table="impressoesTable" data-col="6" data-numeric="true" style="cursor:pointer" title="Clique para ordenar">Valor (R$)</th>
                                <th>Ações</th>
                            </tr>
                        </thead>
                        <tbody></tbody>
                    </table>
                </div>
            </div>
        </section>

    </main>

    <!-- Modal for adding records -->
    <div class="modal-overlay" id="modalOverlay">
        <div class="modal" id="modal">
            <div class="modal-header">
                <h3 id="modalTitle">Novo Registro</h3>
                <button class="modal-close" id="btn-modal-close">&times;</button>
            </div>
            <form class="modal-body" id="modalForm">
                <div id="modalFields"></div>
                <div class="form-group" id="modalAnexoContainer" style="margin-top: 15px;">
                    <label for="modalAnexo">Anexar Comprovante / Fatura (PDF) <span style="font-size:0.8em; color:#8892a4;">(Opcional)</span></label>
                    <input type="file" id="modalAnexo" accept=".pdf" style="padding: 10px; background: rgba(0,0,0,0.2); border: 1px dashed rgba(255,255,255,0.2); width: 100%; border-radius: 6px; color: #fff; cursor: pointer;">
                </div>
                <div class="modal-actions">
                    <button type="button" class="btn-cancel" id="btn-modal-cancel">Cancelar</button>
                    <button type="submit" class="btn-submit">Salvar Registro</button>
                </div>
            </form>
        </div>
    </div>

    <!-- Toast notification -->
    <div class="toast" id="toast">
        <span class="toast-icon">✓</span>
        <span class="toast-text" id="toastText">Registro adicionado!</span>
    </div>

    <!-- PDF Confirm Modal -->
    <div class="modal-overlay" id="pdfConfirmOverlay">
        <div class="modal pdf-confirm-modal">
            <div class="modal-header">
                <h3>📄 Dados Extraídos da Conta de Energia</h3>
                <button class="modal-close" id="btn-pdf-confirm-close">&times;</button>
            </div>
            <div class="modal-body">
                <p class="pdf-confirm-subtitle">Revise os dados extraídos do PDF. Corrija se necessário antes de salvar.</p>
                <div class="pdf-confirm-grid">
                    <div class="form-group">
                        <label for="pdf-mes">Mês</label>
                        <select id="pdf-mes">
                            <option value="Janeiro">Janeiro</option>
                            <option value="Fevereiro">Fevereiro</option>
                            <option value="Março">Março</option>
                            <option value="Abril">Abril</option>
                            <option value="Maio">Maio</option>
                            <option value="Junho">Junho</option>
                            <option value="Julho">Julho</option>
                            <option value="Agosto">Agosto</option>
                            <option value="Setembro">Setembro</option>
                            <option value="Outubro">Outubro</option>
                            <option value="Novembro">Novembro</option>
                            <option value="Dezembro">Dezembro</option>
                        </select>
                    </div>
                    <div class="form-group">
                        <label for="pdf-ano">Ano</label>
                        <input type="number" id="pdf-ano" placeholder="2025">
                    </div>
                    <div class="form-group">
                        <label for="pdf-valor">Valor (R$)</label>
                        <input type="number" id="pdf-valor" step="0.01">
                    </div>
                    <div class="form-group">
                        <label for="pdf-kwh">Consumo (kWh)</label>
                        <input type="number" id="pdf-kwh" step="0.001" step="0.001">
                    </div>
                    <div class="form-group">
                        <label for="pdf-dias">Dias</label>
                        <input type="number" id="pdf-dias">
                    </div>
                    <div class="form-group">
                        <label for="pdf-rskwh">R$/kWh</label>
                        <input type="number" id="pdf-rskwh" step="0.001">
                    </div>
                </div>
                <div class="pdf-extracted-text" id="pdfExtractedPreview">
                    <details>
                        <summary>Ver texto extraído do PDF</summary>
                        <pre id="pdfRawText"></pre>
                    </details>
                </div>
                <div class="modal-actions">
                    <button type="button" class="btn-cancel" id="btn-pdf-confirm-cancel">Cancelar</button>
                    <button type="button" class="btn-submit" id="btn-pdf-confirm-save">✓ Salvar Registro</button>
                </div>
            </div>
        </div>
    </div>

    <!-- PDF Duplicate Popup -->
    <div class="modal-overlay" id="pdfDuplicateOverlay">
        <div class="modal pdf-duplicate-modal">
            <div class="modal-header">
                <h3>⚠️ Registro Já Existente</h3>
                <button class="modal-close" id="btn-pdf-dup-close">&times;</button>
            </div>
            <div class="modal-body">
                <div class="pdf-duplicate-content">
                    <div class="pdf-duplicate-icon">⚠️</div>
                    <p class="pdf-duplicate-msg" id="pdfDuplicateMsg">Este registro já se encontra cadastrado no sistema.</p>
                    <div class="pdf-duplicate-details" id="pdfDuplicateDetails"></div>
                </div>
                <div class="modal-actions">
                    <button type="button" class="btn-cancel" id="btn-pdf-dup-fechar">Fechar</button>
                </div>
            </div>
        </div>
    </div>

    <!-- Água PDF Confirm Modal -->
    <div class="modal-overlay" id="aguaPdfConfirmOverlay">
        <div class="modal pdf-confirm-modal">
            <div class="modal-header">
                <h3>📄 Dados Extraídos da Conta de Água</h3>
                <button class="modal-close" id="btn-agua-pdf-confirm-close">&times;</button>
            </div>
            <div class="modal-body">
                <p class="pdf-confirm-subtitle">Revise os dados extraídos do PDF. Corrija se necessário antes de salvar.</p>
                <div class="pdf-confirm-grid">
                    <div class="form-group">
                        <label for="agua-pdf-mes">Mês</label>
                        <select id="agua-pdf-mes">
                            <option value="Janeiro">Janeiro</option>
                            <option value="Fevereiro">Fevereiro</option>
                            <option value="Março">Março</option>
                            <option value="Abril">Abril</option>
                            <option value="Maio">Maio</option>
                            <option value="Junho">Junho</option>
                            <option value="Julho">Julho</option>
                            <option value="Agosto">Agosto</option>
                            <option value="Setembro">Setembro</option>
                            <option value="Outubro">Outubro</option>
                            <option value="Novembro">Novembro</option>
                            <option value="Dezembro">Dezembro</option>
                        </select>
                    </div>
                    <div class="form-group">
                        <label for="agua-pdf-ano">Ano</label>
                        <input type="number" id="agua-pdf-ano" placeholder="2026">
                    </div>
                    <div class="form-group">
                        <label for="agua-pdf-consumo">Consumo (m³)</label>
                        <input type="number" id="agua-pdf-consumo">
                    </div>
                    <div class="form-group">
                        <label for="agua-pdf-valor">Valor (R$)</label>
                        <input type="number" id="agua-pdf-valor" step="0.01">
                    </div>
                    <div class="form-group">
                        <label for="agua-pdf-dias">Dias</label>
                        <input type="number" id="agua-pdf-dias">
                    </div>
                    <div class="form-group">
                        <label for="agua-pdf-m3dia">m³/dia</label>
                        <input type="number" id="agua-pdf-m3dia" step="0.01">
                    </div>
                    <div class="form-group">
                        <label for="agua-pdf-rsm3">R$/m³</label>
                        <input type="number" id="agua-pdf-rsm3" step="0.01">
                    </div>
                </div>
                <div class="pdf-extracted-text" id="aguaPdfExtractedPreview">
                    <details>
                        <summary>Ver texto extraído do PDF</summary>
                        <pre id="aguaPdfRawText"></pre>
                    </details>
                </div>
                <div class="modal-actions">
                    <button type="button" class="btn-cancel" id="btn-agua-pdf-confirm-cancel">Cancelar</button>
                    <button type="button" class="btn-submit" id="btn-agua-pdf-confirm-save">✓ Salvar Registro</button>
                </div>
            </div>
        </div>
    </div>

    <!-- Água PDF Duplicate Popup -->
    <div class="modal-overlay" id="aguaPdfDuplicateOverlay">
        <div class="modal pdf-duplicate-modal">
            <div class="modal-header">
                <h3>⚠️ Registro Já Existente</h3>
                <button class="modal-close" id="btn-agua-pdf-dup-close">&times;</button>
            </div>
            <div class="modal-body">
                <div class="pdf-duplicate-content">
                    <div class="pdf-duplicate-icon">⚠️</div>
                    <p class="pdf-duplicate-msg" id="aguaPdfDuplicateMsg">Este registro já se encontra cadastrado no sistema.</p>
                    <div class="pdf-duplicate-details" id="aguaPdfDuplicateDetails"></div>
                </div>
                <div class="modal-actions">
                    <button type="button" class="btn-cancel" id="btn-agua-pdf-dup-fechar">Fechar</button>
                </div>
            </div>
        </div>
    </div>

    <!-- Metas Modal -->
    <div class="modal-overlay" id="metasOverlay">
        <div class="modal" style="max-width: 600px;">
            <div class="modal-header">
                <h3 id="metasTitle">🎯 Definir Metas</h3>
                <button class="modal-close" id="btn-metas-close">&times;</button>
            </div>
            <form class="modal-body" id="metasForm">
                <p class="section-subtitle" style="margin-bottom: 15px;">Defina o plano mensal de consumo para <span id="metasAnoSpan"></span>.</p>
                <div class="pdf-confirm-grid" id="metasGrid">
                    <!-- Meses injetados via JS -->
                </div>
                <div class="modal-actions">
                    <button type="button" class="btn-cancel" id="btn-metas-cancel">Cancelar</button>
                    <button type="submit" class="btn-submit">💾 Salvar Metas</button>
                </div>
            </form>
        </div>
    </div>
    `;
}

// ============ BIND EVENTS ============
function bindEvents() {
    // Navigation
    document.querySelectorAll('.nav-btn').forEach(btn => {
        btn.addEventListener('click', () => navigateTo(btn.dataset.section));
    });

    // Hamburger
    document.getElementById('hamburger').addEventListener('click', () => {
        document.getElementById('sidebar').classList.toggle('open');
        document.getElementById('sidebarOverlay').classList.toggle('active');
    });
    document.getElementById('sidebarOverlay').addEventListener('click', () => {
        document.getElementById('sidebar').classList.remove('open');
        document.getElementById('sidebarOverlay').classList.remove('active');
    });

    // Year selects
    document.getElementById('overviewPageYear').addEventListener('change', updateOverviewPage);
    document.getElementById('energiaPageYear').addEventListener('change', updateEnergiaPage);
    document.getElementById('aguaPageYear').addEventListener('change', updateAguaPage);
    document.getElementById('glpCozinhaPageYear').addEventListener('change', updateGLPCozinhaPage);
    document.getElementById('glpEmpilhadeiraPageYear').addEventListener('change', updateGLPEmpilhadeiraPage);
    document.getElementById('oleoPageYear').addEventListener('change', updateOleoPage);
    document.getElementById('impressoesPageYear').addEventListener('change', updateImpressoesPage);
    document.getElementById('impressoesSectorFilter').addEventListener('change', updateImpressoesPage);
    document.getElementById('impressoesTypeFilter').addEventListener('change', updateImpressoesPage);

    // Print buttons
    document.getElementById('btn-print-overview').addEventListener('click', () => { closeAllDropdowns(); printReport('section-overview'); });
    document.getElementById('btn-print-energia').addEventListener('click', () => { closeAllDropdowns(); printReport('section-energia'); });
    document.getElementById('btn-print-agua').addEventListener('click', () => { closeAllDropdowns(); printReport('section-agua'); });
    document.getElementById('btn-print-glp-cozinha').addEventListener('click', () => { closeAllDropdowns(); printReport('section-glp-cozinha'); });
    document.getElementById('btn-print-glp-empilhadeira').addEventListener('click', () => { closeAllDropdowns(); printReport('section-glp-empilhadeira'); });
    document.getElementById('btn-print-oleo').addEventListener('click', () => { closeAllDropdowns(); printReport('section-oleo'); });
    document.getElementById('btn-print-impressoes').addEventListener('click', () => { closeAllDropdowns(); printReport('section-impressoes'); });

    // CSV Export buttons
    document.getElementById('btn-export-energia').addEventListener('click', () => { closeAllDropdowns(); exportTableToCSV('energiaTable', 'energia_mensal'); });
    document.getElementById('btn-export-agua').addEventListener('click', () => { closeAllDropdowns(); exportTableToCSV('aguaTable', 'agua_esgoto_mensal'); });
    document.getElementById('btn-export-glpCozinha').addEventListener('click', () => { closeAllDropdowns(); exportTableToCSV('glpCozinhaTable', 'glp_cozinha_mensal'); });
    document.getElementById('btn-export-oleo').addEventListener('click', () => { closeAllDropdowns(); exportTableToCSV('oleoTable', 'oleo_gerador_mensal'); });
    document.getElementById('btn-export-impressoes').addEventListener('click', () => { closeAllDropdowns(); exportTableToCSV('impressoesTable', 'impressoes_corporativas'); });

    // PDF Import buttons
    document.getElementById('btn-import-pdf').addEventListener('click', () => document.getElementById('pdfFileInput').click());
    document.getElementById('pdfFileInput').addEventListener('change', handlePDFUpload);
    document.getElementById('btn-import-agua-pdf').addEventListener('click', () => document.getElementById('aguaPdfFileInput').click());
    document.getElementById('aguaPdfFileInput').addEventListener('change', handleAguaPDFUpload);

    // Metas buttons (agora dentro do card de metas)
    document.getElementById('btn-metas-energia').addEventListener('click', () => openMetasModal('energia'));
    document.getElementById('btn-metas-agua').addEventListener('click', () => openMetasModal('agua'));

    // Dropdown Relatórios - toggle ao clicar e fechar ao clicar fora
    const dropdownIds = ['overview', 'energia', 'agua', 'glpCozinha', 'glpEmpilhadeira', 'oleo', 'impressoes'];
    dropdownIds.forEach(id => {
        const btn = document.getElementById(`btn-relatorios-${id}`);
        const menu = document.getElementById(`dropdown-menu-${id}`);
        if (btn && menu) {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                const isOpen = menu.classList.contains('open');
                closeAllDropdowns();
                if (!isOpen) menu.classList.add('open');
            });
        }
    });
    document.addEventListener('click', closeAllDropdowns);

    // Add record buttons
    const addButtonMap = {
        'btn-add-energia': 'energia',
        'btn-add-agua': 'agua',
        'btn-add-glpCozinha': 'glpCozinha',
        'btn-add-glpEmpilhadeira': 'glpEmpilhadeira',
        'btn-add-oleo': 'oleo',
        'btn-add-impressoes': 'impressoes'
    };
    Object.keys(addButtonMap).forEach(id => {
        const btn = document.getElementById(id);
        if (btn) {
            btn.addEventListener('click', () => openModal(addButtonMap[id]));
        }
    });

    // Modal events
    document.getElementById('btn-modal-close').addEventListener('click', closeModal);
    document.getElementById('btn-modal-cancel').addEventListener('click', closeModal);
    document.getElementById('modalForm').addEventListener('submit', submitRecord);
    document.getElementById('modalOverlay').addEventListener('click', (e) => { if (e.target === document.getElementById('modalOverlay')) closeModal(); });

    // Metas modal events
    document.getElementById('btn-metas-close').addEventListener('click', closeMetasModal);
    document.getElementById('btn-metas-cancel').addEventListener('click', closeMetasModal);
    document.getElementById('metasForm').addEventListener('submit', submitMetas);
    document.getElementById('metasOverlay').addEventListener('click', (e) => { if (e.target === document.getElementById('metasOverlay')) closeMetasModal(); });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeModal();
            closeMetasModal();
        }
    });

    // PDF Confirm modal events
    document.getElementById('btn-pdf-confirm-close').addEventListener('click', closePdfConfirm);
    document.getElementById('btn-pdf-confirm-cancel').addEventListener('click', closePdfConfirm);
    document.getElementById('btn-pdf-confirm-save').addEventListener('click', confirmPdfImport);

    // PDF Duplicate modal events
    document.getElementById('btn-pdf-dup-close').addEventListener('click', closePdfDuplicate);
    document.getElementById('btn-pdf-dup-fechar').addEventListener('click', closePdfDuplicate);

    // Água PDF Confirm modal events
    document.getElementById('btn-agua-pdf-confirm-close').addEventListener('click', closeAguaPdfConfirm);
    document.getElementById('btn-agua-pdf-confirm-cancel').addEventListener('click', closeAguaPdfConfirm);
    document.getElementById('btn-agua-pdf-confirm-save').addEventListener('click', confirmAguaPdfImport);

    // Água PDF Duplicate modal events
    document.getElementById('btn-agua-pdf-dup-close').addEventListener('click', closeAguaPdfDuplicate);
    document.getElementById('btn-agua-pdf-dup-fechar').addEventListener('click', closeAguaPdfDuplicate);

    // Table sort headers (using data attributes instead of onclick)
    document.querySelectorAll('th[data-table]').forEach(th => {
        th.addEventListener('click', () => {
            sortTable(th.dataset.table, parseInt(th.dataset.col), th.dataset.numeric === 'true');
        });
    });

    // Table filter inputs
    ['energiaTable', 'aguaTable', 'glpCozinhaTable', 'glpEmpilhadeiraTable', 'oleoTable', 'impressoesTable'].forEach(tableId => {
        const input = document.getElementById('filter-' + tableId);
        if (input) {
            input.addEventListener('input', () => filterTable(tableId, input.value));
        }
    });

    // Energia Faturas - Back and Add buttons
    document.getElementById('btn-back-energia').addEventListener('click', closeEnergiaFaturas);
    document.getElementById('btn-add-fatura').addEventListener('click', () => {
        document.getElementById('pdfFileInput').click();
    });

    // After print cleanup
    window.addEventListener('afterprint', () => {
        document.querySelectorAll('.section').forEach(s => {
            s.removeAttribute('data-print-date');
        });
    });
}

// ============ DROPDOWN RELATÓRIOS ============
function closeAllDropdowns() {
    document.querySelectorAll('.dropdown-menu.open').forEach(m => m.classList.remove('open'));
}

// ============ STATE ============
let charts = {};
let activeSection = 'overview';

// ============ GLOBALS ============
let DASHBOARD_DATA = null;

// ============ API FETCH ============
async function loadDashboardData() {
    try {
        const response = await fetch('/api/data');
        if (!response.ok) throw new Error('Network response was not ok');
        DASHBOARD_DATA = await response.json();

        // Inicializa a interface após carregar os dados
        renderOverview();
        initEnergia();
        initAgua();
        initGLPCozinha();
        initGLPEmpilhadeira();
        initOleo();
        initImpressoes();
    } catch (error) {
        console.error('Erro ao carregar dados da API:', error);
        showToast('Erro ao comunicar com o servidor NodeJS. A dashboard não conseguiu carregar os dados.');
    }
}

function navigateTo(section) {
    activeSection = section;
    document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
    document.querySelector(`.nav-btn[data-section="${section}"]`).classList.add('active');
    document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
    document.getElementById(`section-${section}`).classList.add('active');
    document.getElementById('sidebar').classList.remove('open');
    document.getElementById('sidebarOverlay').classList.remove('active');
}

// ============ UTILITIES ============
const MONTH_NAMES = ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez'];
const MONTH_FULL = ['Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho', 'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'];

function fmtMoney(val) {
    if (val == null || val === '') return '-';
    const num = Number(val);
    if (isNaN(num)) return '-';
    return 'R$ ' + num.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}
function fmtNum(val, dec = 0) {
    if (val == null || val === '') return '-';
    const num = Number(val);
    if (isNaN(num)) return '-';
    return num.toLocaleString('pt-BR', { minimumFractionDigits: dec, maximumFractionDigits: dec });
}
function fmtPct(val) {
    if (val == null) return '-';
    return (val >= 0 ? '+' : '') + (val * 100).toFixed(1) + '%';
}
function getUniqueYears(records, field = 'ano') {
    return [...new Set(records.map(r => r[field]).filter(Boolean))].sort();
}
function getYearsFromDates(records) {
    return [...new Set(records.map(r => r.data ? parseInt(r.data.substring(0, 4)) : null).filter(Boolean))].sort();
}
function populateYearSelect(selectId, years, defaultYear) {
    const sel = document.getElementById(selectId);
    if (!sel) return;
    const currentValue = sel.value ? parseInt(sel.value) : null;
    const effectiveDefault = (currentValue && years.includes(currentValue)) ? currentValue : defaultYear;
    sel.innerHTML = years.map(y => `<option value="${y}" ${y === effectiveDefault ? 'selected' : ''}>${y}</option>`).join('');
}
function destroyChart(id) {
    if (charts[id]) { charts[id].destroy(); delete charts[id]; }
}
function showToast(msg) {
    const t = document.getElementById('toast');
    document.getElementById('toastText').textContent = msg;
    t.classList.add('show');
    setTimeout(() => t.classList.remove('show'), 3000);
}
function getSelectedYear(selectId) {
    return parseInt(document.getElementById(selectId).value);
}

Chart.defaults.color = '#8892a4';
Chart.defaults.borderColor = 'rgba(255,255,255,0.06)';
Chart.defaults.font.family = 'Inter';

// ============ OVERVIEW ============
function renderOverview() {
    // Coletar todos os anos disponíveis em todas as categorias
    const allYears = new Set();
    DASHBOARD_DATA.energia.records.forEach(r => { if (r.ano) allYears.add(r.ano); });
    DASHBOARD_DATA.agua.records.forEach(r => { if (r.ano) allYears.add(r.ano); });
    DASHBOARD_DATA.glpCozinha.records.forEach(r => { if (r.data) allYears.add(parseInt(r.data.substring(0, 4))); });
    DASHBOARD_DATA.glpEmpilhadeira.records.forEach(r => { if (r.data) allYears.add(parseInt(r.data.substring(0, 4))); });
    DASHBOARD_DATA.oleoGerador.records.forEach(r => { if (r.data) allYears.add(parseInt(r.data.substring(0, 4))); });
    DASHBOARD_DATA.impressoes.records.forEach(r => { if (r.ano) allYears.add(r.ano); });

    const sortedYears = [...allYears].filter(Boolean).sort();
    const currentYear = new Date().getFullYear();
    const defaultYear = sortedYears.includes(currentYear) ? currentYear : sortedYears[sortedYears.length - 1];
    populateYearSelect('overviewPageYear', sortedYears, defaultYear);
    updateOverviewPage();
}

function updateOverviewPage() {
    const selectedYear = getSelectedYear('overviewPageYear');
    const kpiContainer = document.getElementById('overviewKpis');

    const energiaTotal = DASHBOARD_DATA.energia.records.filter(r => r.ano === selectedYear).reduce((s, r) => s + (r.valorRS || 0), 0);
    const energiaKwh = DASHBOARD_DATA.energia.records.filter(r => r.ano === selectedYear).reduce((s, r) => s + (r.kwh || 0), 0);
    const aguaTotal = DASHBOARD_DATA.agua.records.filter(r => r.ano === selectedYear).reduce((s, r) => s + (r.valorRS || 0), 0);
    const aguaM3 = DASHBOARD_DATA.agua.records.filter(r => r.ano === selectedYear).reduce((s, r) => s + (r.consumoM3 || 0), 0);
    const glpCozRecordsCY = DASHBOARD_DATA.glpCozinha.records.filter(r => r.data && r.data.startsWith(String(selectedYear)));
    const glpCozTotal = glpCozRecordsCY.reduce((s, r) => s + (r.valorRS || 0), 0);
    const glpEmpRecordsCY = DASHBOARD_DATA.glpEmpilhadeira.records.filter(r => r.data && r.data.startsWith(String(selectedYear)));
    const glpEmpTotal = glpEmpRecordsCY.reduce((s, r) => s + (r.valorRS || 0), 0);
    const oleoRecordsCY = DASHBOARD_DATA.oleoGerador.records.filter(r => r.data && r.data.startsWith(String(selectedYear)));
    const oleoTotal = oleoRecordsCY.filter(r => r.valor).reduce((s, r) => s + (r.valor || 0), 0);
    const impTotal = DASHBOARD_DATA.impressoes.records.filter(r => r.ano === selectedYear).reduce((s, r) => s + (r.valor || 0), 0);

    kpiContainer.innerHTML = `
        <div class="kpi-card" style="--accent: var(--c-energia); cursor:pointer" onclick="navigateTo('energia')">
            <div class="kpi-icon">⚡</div>
            <div class="kpi-label">Energia (${selectedYear})</div>
            <div class="kpi-value">${fmtMoney(energiaTotal)}</div>
            <div class="kpi-detail">${fmtNum(energiaKwh)} kWh consumidos</div>
        </div>
        <div class="kpi-card" style="--accent: var(--c-agua); cursor:pointer" onclick="navigateTo('agua')">
            <div class="kpi-icon">💧</div>
            <div class="kpi-label">Água (${selectedYear})</div>
            <div class="kpi-value">${fmtMoney(aguaTotal)}</div>
            <div class="kpi-detail">${fmtNum(aguaM3)} m³ consumidos</div>
        </div>
        <div class="kpi-card" style="--accent: var(--c-glp-cozinha); cursor:pointer" onclick="navigateTo('glp-cozinha')">
            <div class="kpi-icon">🔥</div>
            <div class="kpi-label">GLP Cozinha (${selectedYear})</div>
            <div class="kpi-value">${fmtMoney(glpCozTotal)}</div>
            <div class="kpi-detail">${glpCozRecordsCY.length} abastecimentos</div>
        </div>
        <div class="kpi-card" style="--accent: var(--c-glp-empilhadeira); cursor:pointer" onclick="navigateTo('glp-empilhadeira')">
            <div class="kpi-icon">🏗️</div>
            <div class="kpi-label">GLP Empilhadeira (${selectedYear})</div>
            <div class="kpi-value">${fmtMoney(glpEmpTotal)}</div>
            <div class="kpi-detail">${glpEmpRecordsCY.length} abastecimentos</div>
        </div>
        <div class="kpi-card" style="--accent: var(--c-oleo); cursor:pointer" onclick="navigateTo('oleo')">
            <div class="kpi-icon">⛽</div>
            <div class="kpi-label">Óleo Gerador (${selectedYear})</div>
            <div class="kpi-value">${fmtMoney(oleoTotal)}</div>
            <div class="kpi-detail">${oleoRecordsCY.length} registros</div>
        </div>
        <div class="kpi-card" style="--accent: var(--c-impressoes); cursor:pointer" onclick="navigateTo('impressoes')">
            <div class="kpi-icon">🖨️</div>
            <div class="kpi-label">Impressões ${selectedYear}</div>
            <div class="kpi-value">${fmtNum(impTotal, 2)}</div>
            <div class="kpi-detail">${DASHBOARD_DATA.impressoes.sectors.length} setores</div>
        </div>`;

    destroyChart('overviewBarChart');
    const labels = MONTH_NAMES;
    const energiaByMonth = Array(12).fill(0);
    DASHBOARD_DATA.energia.records.filter(r => r.ano === selectedYear).forEach(r => {
        const m = MONTH_FULL.indexOf(r.mes);
        if (m >= 0) energiaByMonth[m] += (r.valorRS || 0);
    });
    const aguaByMonth = Array(12).fill(0);
    DASHBOARD_DATA.agua.records.filter(r => r.ano === selectedYear).forEach(r => {
        const m = MONTH_FULL.indexOf(r.mes);
        if (m >= 0) aguaByMonth[m] += (r.valorRS || 0);
    });
    const glpCozByMonth = Array(12).fill(0);
    DASHBOARD_DATA.glpCozinha.records.filter(r => r.data && r.data.startsWith(String(selectedYear))).forEach(r => {
        const m = parseInt(r.data.substring(5, 7)) - 1;
        if (m >= 0 && m < 12) glpCozByMonth[m] += (r.valorRS || 0);
    });
    const glpEmpByMonth = Array(12).fill(0);
    DASHBOARD_DATA.glpEmpilhadeira.records.filter(r => r.data && r.data.startsWith(String(selectedYear))).forEach(r => {
        const m = parseInt(r.data.substring(5, 7)) - 1;
        if (m >= 0 && m < 12) glpEmpByMonth[m] += (r.valorRS || 0);
    });
    const oleoByMonth = Array(12).fill(0);
    DASHBOARD_DATA.oleoGerador.records.filter(r => r.data && r.data.startsWith(String(selectedYear))).forEach(r => {
        const m = parseInt(r.data.substring(5, 7)) - 1;
        if (m >= 0 && m < 12) oleoByMonth[m] += (r.valor || 0);
    });

    charts['overviewBarChart'] = new Chart(document.getElementById('overviewBarChart'), {
        type: 'bar',
        data: {
            labels: labels,
            datasets: [
                { label: 'Energia (R$)', data: energiaByMonth, backgroundColor: 'rgba(245,158,11,0.7)', borderRadius: 6 },
                { label: 'Água (R$)', data: aguaByMonth, backgroundColor: 'rgba(59,130,246,0.7)', borderRadius: 6 },
                { label: 'GLP Cozinha (R$)', data: glpCozByMonth, backgroundColor: 'rgba(239,68,68,0.7)', borderRadius: 6 },
                { label: 'GLP Empilhadeira (R$)', data: glpEmpByMonth, backgroundColor: 'rgba(16,185,129,0.7)', borderRadius: 6 },
                { label: 'Óleo Gerador (R$)', data: oleoByMonth, backgroundColor: 'rgba(249,115,22,0.7)', borderRadius: 6 }
            ]
        },
        options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { position: 'top' } }, scales: { y: { beginAtZero: true, ticks: { callback: v => 'R$ ' + (v / 1000).toFixed(0) + 'k' } } } }
    });
}

// ============ ENERGIA - Single filter ============
function initEnergia() {
    const currentYear = new Date().getFullYear();
    let years = getUniqueYears(DASHBOARD_DATA.energia.records);
    if (!years.includes(currentYear)) years.push(currentYear);
    years.sort();
    populateYearSelect('energiaPageYear', years, years[years.length - 1]);
    updateEnergiaPage();
}

function updateEnergiaPage() {
    const year = getSelectedYear('energiaPageYear');
    const records = DASHBOARD_DATA.energia.records;
    const yearData = records.filter(r => r.ano === year);
    const prevData = records.filter(r => r.ano === year - 1);
    const totalRS = yearData.reduce((s, r) => s + (r.valorRS || 0), 0);
    const totalKwh = yearData.reduce((s, r) => s + (r.kwh || 0), 0);
    const prevRS = prevData.reduce((s, r) => s + (r.valorRS || 0), 0);
    const variation = prevRS > 0 ? (totalRS - prevRS) / prevRS : 0;
    const numMonths = new Set(yearData.map(r => r.mesIdx)).size || 1;
    const avgMensalRS = totalRS / numMonths;

    document.getElementById('energiaKpis').innerHTML = `
        <div class="kpi-card" style="--accent: var(--c-energia)"><div class="kpi-label">Total ${year} (R$)</div><div class="kpi-value">${fmtMoney(totalRS)}</div></div>
        <div class="kpi-card" style="--accent: var(--c-energia)"><div class="kpi-label">Total kWh ${year}</div><div class="kpi-value">${fmtNum(totalKwh)}</div></div>
        <div class="kpi-card" style="--accent: var(--c-energia)"><div class="kpi-label">Variação vs ${year - 1}</div><div class="kpi-value ${variation >= 0 ? 'kpi-negative' : 'kpi-positive'}">${fmtPct(variation)}</div></div>
        <div class="kpi-card" style="--accent: var(--c-energia)"><div class="kpi-label">Média Mensal Realizada</div><div class="kpi-value">${fmtNum(totalKwh / numMonths)} kWh</div></div>
        <div class="kpi-card" style="--accent: var(--c-energia)"><div class="kpi-label">Custo Médio Mensal (R$)</div><div class="kpi-value">${fmtMoney(avgMensalRS)}</div></div>`;

    destroyChart('energiaCostChart');
    charts['energiaCostChart'] = new Chart(document.getElementById('energiaCostChart'), {
        type: 'bar',
        data: { labels: MONTH_NAMES, datasets: [{ label: `Custo ${year} (R$)`, data: MONTH_NAMES.map((_, i) => { const r = yearData.find(r => r.mesIdx === i); return r ? r.valorRS : 0; }), backgroundColor: 'rgba(245,158,11,0.6)', borderColor: 'rgba(245,158,11,1)', borderWidth: 1, borderRadius: 6 }] },
        options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } }, scales: { y: { beginAtZero: true, ticks: { callback: v => 'R$ ' + (v / 1000).toFixed(0) + 'k' } } } }
    });

    const metasData = Array(12).fill(null);
    if (DASHBOARD_DATA.metas && DASHBOARD_DATA.metas.energia) {
        DASHBOARD_DATA.metas.energia.filter(m => m.ano === year).forEach(m => {
            metasData[m.mesIdx] = m.valor;
        });
    }

    destroyChart('energiaKwhChart');
    charts['energiaKwhChart'] = new Chart(document.getElementById('energiaKwhChart'), {
        type: 'line',
        data: {
            labels: MONTH_NAMES,
            datasets: [
                { label: `kWh ${year}`, data: MONTH_NAMES.map((_, i) => { const r = yearData.find(r => r.mesIdx === i); return r ? r.kwh : 0; }), borderColor: '#f59e0b', backgroundColor: 'rgba(245,158,11,0.1)', fill: true, tension: 0.4, pointRadius: 5, pointBackgroundColor: '#f59e0b' },
                { label: `Meta kWh ${year}`, data: metasData, borderColor: '#ef4444', backgroundColor: 'transparent', borderDash: [5, 5], tension: 0.1, pointRadius: 0, pointHoverRadius: 6, pointHitRadius: 15, pointBackgroundColor: '#ef4444', borderWidth: 2 }
            ]
        },
        options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: true } }, scales: { y: { beginAtZero: true } } }
    });

    // Metas/Media Panel HTML
    const pRealM = totalKwh / numMonths;
    const isMetaActive = metasData.some(m => m !== null);
    document.getElementById('energiaMetasCardBody').innerHTML = `
        <div style="display: flex; gap: 20px; margin-bottom: 20px; flex-wrap: wrap;">
            <div style="background: rgba(245,158,11,0.1); border: 1px solid rgba(245,158,11,0.3); padding: 15px; border-radius: 8px; flex: 1; min-width: 250px;">
                <div style="font-size: 12px; color: #f59e0b; text-transform: uppercase; font-weight: 600; margin-bottom: 5px;">Média Mensal Realizada</div>
                <div style="font-size: 24px; font-weight: 700; color: #fff;">${fmtNum(pRealM)} <span style="font-size: 14px; font-weight: 400; color: #8892a4">kWh</span></div>
            </div>
            <div style="background: rgba(239,68,68,0.1); border: 1px solid rgba(239,68,68,0.3); padding: 15px; border-radius: 8px; flex: 1; min-width: 250px;">
                <div style="font-size: 12px; color: #ef4444; text-transform: uppercase; font-weight: 600; margin-bottom: 5px;">Status do Planejamento</div>
                <div style="font-size: 16px; color: #fff; line-height: 1.4; margin-top: 5px;">
                    ${isMetaActive ? 'Metas definidas para ' + year + '. Acompanhe a tabela abaixo.' : 'Nenhuma meta definida para ' + year + '. Clique em "Definir Metas".'}
                </div>
            </div>
        </div>
        ${isMetaActive ? `
        <table style="width: 100%; border-collapse: collapse; text-align: left;">
            <thead>
                <tr style="border-bottom: 1px solid rgba(255,255,255,0.05);">
                    <th style="padding: 10px; color: #fff; font-weight: 500;">Mês</th>
                    <th style="padding: 10px; color: #fff; font-weight: 500;">Planejado (Meta)</th>
                    <th style="padding: 10px; color: #fff; font-weight: 500;">Realizado</th>
                    <th style="padding: 10px; color: #fff; font-weight: 500;">Status (Acima/Abaixo da Meta)</th>
                    <th style="padding: 10px; color: #fff; font-weight: 500;">Ações</th>
                </tr>
            </thead>
            <tbody>
                ${MONTH_NAMES.map((mName, i) => {
        const planejado = metasData[i];
        let real = null;
        const rObj = yearData.find(r => r.mesIdx === i);
        if (rObj && rObj.kwh !== undefined) real = rObj.kwh;

        const diff = (planejado !== null && real !== null) ? (real - planejado) : null;

        let diffHtml = '<span style="color: #8892a4;">-</span>';
        if (diff !== null) {
            const color = diff > 0 ? '#ef4444' : '#10b981';
            const sign = diff > 0 ? '+' : '';
            const text = diff > 0 ? 'Acima da meta' : 'Dentro da meta';
            diffHtml = `<span style="color: ${color}; font-weight: 500;">${sign}${fmtNum(diff)} kWh (${text})</span>`;
        }
        const actionsHtml = planejado !== null ? `<button onclick="editMeta('energia', ${year}, ${i})" title="Editar Meta" style="background:none; border:none; cursor:pointer; font-size:16px; margin-right:6px; opacity:0.8; transition:0.2s;">✏️</button><button onclick="deleteMeta('energia', ${year}, ${i})" title="Excluir Meta" style="background:none; border:none; cursor:pointer; font-size:16px; opacity:0.8; transition:0.2s;">🗑️</button>` : '';
        return `
                    <tr style="border-bottom: 1px solid rgba(255,255,255,0.02);">
                        <td style="padding: 10px; color: #8892a4;">${mName}</td>
                        <td style="padding: 10px; color: #fff;">${planejado !== null ? fmtNum(planejado) + ' kWh' : '-'}</td>
                        <td style="padding: 10px; color: #fff;">${real !== null ? fmtNum(real) + ' kWh' : '-'}</td>
                        <td style="padding: 10px;">${diffHtml}</td>
                        <td style="padding: 10px;">${actionsHtml}</td>
                    </tr>
                    `;
    }).join('')}
            </tbody>
        </table>` : ''}
    `;

    const tbody = document.querySelector('#energiaTable tbody');
    tbody.innerHTML = yearData.map(r => {
        const idx = records.indexOf(r);
        return `<tr>
                    <td>${r.mes}</td>
                    <td>${r.ano}</td>
                    <td>${fmtMoney(r.valorRS)}</td>
                    <td>${fmtNum(r.kwh)}</td>
                    <td>${r.dias || '-'}</td>
                    <td>${fmtNum(r.rsKwh, 4)}</td>
                    <td>
                        <button onclick="openEnergiaFaturas(${r.id}, '${r.mes}', ${r.ano})" title="Gerenciar Faturas" style="background:none; border:none; cursor:pointer; font-size:16px; margin-right:8px; opacity:0.8; transition:0.2s;">📁</button>
                        <button onclick="deleteRecord('energia', ${idx})" title="Excluir" style="background:none; border:none; cursor:pointer; font-size:16px; opacity:0.8; transition:0.2s;">🗑️</button>
                    </td>
                </tr>`;
    }).join('');
}

// ============ ÁGUA - Single filter ============
function initAgua() {
    const currentYear = new Date().getFullYear();
    let years = getUniqueYears(DASHBOARD_DATA.agua.records);
    if (!years.includes(currentYear)) years.push(currentYear);
    years.sort();
    populateYearSelect('aguaPageYear', years, years[years.length - 1]);
    updateAguaPage();
}

function updateAguaPage() {
    const year = getSelectedYear('aguaPageYear');
    const records = DASHBOARD_DATA.agua.records;
    const yearData = records.filter(r => r.ano === year);
    const prevData = records.filter(r => r.ano === year - 1);
    const totalRS = yearData.reduce((s, r) => s + (r.valorRS || 0), 0);
    const totalM3 = yearData.reduce((s, r) => s + (r.consumoM3 || 0), 0);
    const prevRS = prevData.reduce((s, r) => s + (r.valorRS || 0), 0);
    const variation = prevRS > 0 ? (totalRS - prevRS) / prevRS : 0;
    const numMonths = new Set(yearData.map(r => r.mesIdx)).size || 1;
    const avgM3 = totalM3 / numMonths;
    const avgMensalRS = totalRS / numMonths;

    document.getElementById('aguaKpis').innerHTML = `
        <div class="kpi-card" style="--accent: var(--c-agua)"><div class="kpi-label">Total ${year} (R$)</div><div class="kpi-value">${fmtMoney(totalRS)}</div></div>
        <div class="kpi-card" style="--accent: var(--c-agua)"><div class="kpi-label">Total m³ ${year}</div><div class="kpi-value">${fmtNum(totalM3)}</div></div>
        <div class="kpi-card" style="--accent: var(--c-agua)"><div class="kpi-label">Variação vs ${year - 1}</div><div class="kpi-value ${variation >= 0 ? 'kpi-negative' : 'kpi-positive'}">${fmtPct(variation)}</div></div>
        <div class="kpi-card" style="--accent: var(--c-agua)"><div class="kpi-label">Média Mensal Realizada</div><div class="kpi-value">${fmtNum(avgM3, 1)} m³</div></div>
        <div class="kpi-card" style="--accent: var(--c-agua)"><div class="kpi-label">Custo Médio Mensal (R$)</div><div class="kpi-value">${fmtMoney(avgMensalRS)}</div></div>`;

    const metasData = Array(12).fill(null);
    if (DASHBOARD_DATA.metas && DASHBOARD_DATA.metas.agua) {
        DASHBOARD_DATA.metas.agua.filter(m => m.ano === year).forEach(m => {
            metasData[m.mesIdx] = m.valor;
        });
    }

    destroyChart('aguaM3Chart');
    charts['aguaM3Chart'] = new Chart(document.getElementById('aguaM3Chart'), {
        type: 'line',
        data: {
            labels: MONTH_NAMES,
            datasets: [
                { label: `Consumo ${year} (m³)`, data: MONTH_NAMES.map((_, i) => { const r = yearData.find(r => r.mesIdx === i); return r ? r.consumoM3 : 0; }), borderColor: '#3b82f6', backgroundColor: 'rgba(59,130,246,0.1)', fill: true, tension: 0.4, pointRadius: 5, pointBackgroundColor: '#3b82f6' },
                { label: `Meta m³ ${year} `, data: metasData, borderColor: '#ef4444', backgroundColor: 'transparent', borderDash: [5, 5], tension: 0.1, pointRadius: 0, pointHoverRadius: 6, pointHitRadius: 15, pointBackgroundColor: '#ef4444', borderWidth: 2 }
            ]
        },
        options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: true } }, scales: { y: { beginAtZero: true } } }
    });

    destroyChart('aguaCostChart');
    charts['aguaCostChart'] = new Chart(document.getElementById('aguaCostChart'), {
        type: 'bar',
        data: { labels: MONTH_NAMES, datasets: [{ label: `Custo ${year} (R$)`, data: MONTH_NAMES.map((_, i) => { const r = yearData.find(r => r.mesIdx === i); return r ? r.valorRS : 0; }), backgroundColor: 'rgba(59,130,246,0.6)', borderColor: 'rgba(59,130,246,1)', borderWidth: 1, borderRadius: 6 }] },
        options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } }, scales: { y: { beginAtZero: true, ticks: { callback: v => 'R$ ' + (v / 1000).toFixed(0) + 'k' } } } }
    });

    // Metas/Media Panel HTML
    const pRealM = totalM3 / numMonths;
    const isMetaActive = metasData.some(m => m !== null);
    document.getElementById('aguaMetasCardBody').innerHTML = `
        <div style="display: flex; gap: 20px; margin-bottom: 20px; flex-wrap: wrap;">
            <div style="background: rgba(59,130,246,0.1); border: 1px solid rgba(59,130,246,0.3); padding: 15px; border-radius: 8px; flex: 1; min-width: 250px;">
                <div style="font-size: 12px; color: #3b82f6; text-transform: uppercase; font-weight: 600; margin-bottom: 5px;">Média Mensal Realizada</div>
                <div style="font-size: 24px; font-weight: 700; color: #fff;">${fmtNum(pRealM, 1)} <span style="font-size: 14px; font-weight: 400; color: #8892a4">m³</span></div>
            </div>
            <div style="background: rgba(239,68,68,0.1); border: 1px solid rgba(239,68,68,0.3); padding: 15px; border-radius: 8px; flex: 1; min-width: 250px;">
                <div style="font-size: 12px; color: #ef4444; text-transform: uppercase; font-weight: 600; margin-bottom: 5px;">Status do Planejamento</div>
                <div style="font-size: 16px; color: #fff; line-height: 1.4; margin-top: 5px;">
                    ${isMetaActive ? 'Metas definidas para ' + year + '. Acompanhe a tabela abaixo.' : 'Nenhuma meta definida para ' + year + '. Clique em "Definir Metas".'}
                </div>
            </div>
        </div>
        ${isMetaActive ? `
        <table style="width: 100%; border-collapse: collapse; text-align: left;">
            <thead>
                <tr style="border-bottom: 1px solid rgba(255,255,255,0.05);">
                    <th style="padding: 10px; color: #fff; font-weight: 500;">Mês</th>
                    <th style="padding: 10px; color: #fff; font-weight: 500;">Planejado (Meta)</th>
                    <th style="padding: 10px; color: #fff; font-weight: 500;">Realizado</th>
                    <th style="padding: 10px; color: #fff; font-weight: 500;">Status (Acima/Abaixo da Meta)</th>
                    <th style="padding: 10px; color: #fff; font-weight: 500;">Ações</th>
                </tr>
            </thead>
            <tbody>
                ${MONTH_NAMES.map((mName, i) => {
        const planejado = metasData[i];
        let real = null;
        const rObj = yearData.find(r => r.mesIdx === i);
        if (rObj && rObj.consumoM3 !== undefined) real = rObj.consumoM3;

        const diff = (planejado !== null && real !== null) ? (real - planejado) : null;

        let diffHtml = '<span style="color: #8892a4;">-</span>';
        if (diff !== null) {
            const color = diff > 0 ? '#ef4444' : '#10b981';
            const sign = diff > 0 ? '+' : '';
            const text = diff > 0 ? 'Acima da meta' : 'Dentro da meta';
            diffHtml = `<span style="color: ${color}; font-weight: 500;">${sign}${fmtNum(diff, 1)} m³ (${text})</span>`;
        }
        const actionsHtml = planejado !== null ? `<button onclick="editMeta('agua', ${year}, ${i})" title="Editar Meta" style="background:none; border:none; cursor:pointer; font-size:16px; margin-right:6px; opacity:0.8; transition:0.2s;">✏️</button><button onclick="deleteMeta('agua', ${year}, ${i})" title="Excluir Meta" style="background:none; border:none; cursor:pointer; font-size:16px; opacity:0.8; transition:0.2s;">🗑️</button>` : '';
        return `
                    <tr style="border-bottom: 1px solid rgba(255,255,255,0.02);">
                        <td style="padding: 10px; color: #8892a4;">${mName}</td>
                        <td style="padding: 10px; color: #fff;">${planejado !== null ? fmtNum(planejado) + ' m³' : '-'}</td>
                        <td style="padding: 10px; color: #fff;">${real !== null ? fmtNum(real) + ' m³' : '-'}</td>
                        <td style="padding: 10px;">${diffHtml}</td>
                        <td style="padding: 10px;">${actionsHtml}</td>
                    </tr>
                    `;
    }).join('')}
            </tbody>
        </table>` : ''}
    `;

    const tbody = document.querySelector('#aguaTable tbody');
    tbody.innerHTML = yearData.map(r => {
        const idx = records.indexOf(r);
        let anexoBtn = '';
        if (r.anexoBase64) {
            const href = r.anexoBase64.startsWith('data:') ? r.anexoBase64 : `data:application/pdf;base64,${r.anexoBase64}`;
            anexoBtn = `<a href="${href}" download="${r.anexoFilename || 'comprovante.pdf'}" title="Baixar PDF" style="text-decoration:none; margin-right:8px; font-size:16px;">📄</a>`;
        } else if (r.anexo) {
            anexoBtn = `<a href="/${r.anexo}" target="_blank" title="Ver Conta PDF" style="text-decoration:none; margin-right:8px; font-size:16px;">📄</a>`;
        }
        return `<tr><td>${r.mes}</td><td>${r.ano}</td><td>${fmtNum(r.consumoM3)}</td><td>${fmtMoney(r.valorRS)}</td><td>${r.dias || '-'}</td><td>${fmtNum(r.m3Dia, 2)}</td><td>${fmtMoney(r.rsPorM3)}</td><td>${anexoBtn}<button onclick="deleteRecord('agua', ${idx})" title="Excluir" style="background:none; border:none; cursor:pointer; font-size:16px; opacity:0.8; transition:0.2s;">🗑️</button></td></tr>`;
    }).join('');
}

// ============ GLP COZINHA - Single filter ============
function initGLPCozinha() {
    const years = getYearsFromDates(DASHBOARD_DATA.glpCozinha.records);
    populateYearSelect('glpCozinhaPageYear', years, years[years.length - 1]);
    updateGLPCozinhaPage();
}

function updateGLPCozinhaPage() {
    const year = getSelectedYear('glpCozinhaPageYear');
    const records = DASHBOARD_DATA.glpCozinha.records.filter(r => r.data && r.data.startsWith(String(year)));
    const totalRS = records.reduce((s, r) => s + (r.valorRS || 0), 0);
    const totalKg = records.reduce((s, r) => s + (r.qtdKg || 0), 0);
    const avgPrice = records.filter(r => r.rsPorKg).reduce((s, r) => s + r.rsPorKg, 0) / (records.filter(r => r.rsPorKg).length || 1);
    const avgDias = records.filter(r => r.dias).reduce((s, r) => s + r.dias, 0) / (records.filter(r => r.dias).length || 1);
    const numMonths = new Set(records.map(r => r.data ? r.data.substring(5, 7) : null).filter(Boolean)).size || 1;
    const avgMensalRS = totalRS / numMonths;

    document.getElementById('glpCozinhaKpis').innerHTML = `
        <div class="kpi-card" style="--accent: var(--c-glp-cozinha)"><div class="kpi-label">Total Gasto ${year} (R$)</div><div class="kpi-value">${fmtMoney(totalRS)}</div></div>
        <div class="kpi-card" style="--accent: var(--c-glp-cozinha)"><div class="kpi-label">Total Consumido ${year} (Kg)</div><div class="kpi-value">${fmtNum(totalKg)}</div></div>
        <div class="kpi-card" style="--accent: var(--c-glp-cozinha)"><div class="kpi-label">Preço Médio R$/Kg</div><div class="kpi-value">${fmtNum(avgPrice, 2)}</div></div>
        <div class="kpi-card" style="--accent: var(--c-glp-cozinha)"><div class="kpi-label">Média Dias entre Abast.</div><div class="kpi-value">${fmtNum(avgDias, 0)} dias</div></div>
        <div class="kpi-card" style="--accent: var(--c-glp-cozinha)"><div class="kpi-label">Custo Médio Mensal (R$)</div><div class="kpi-value">${fmtMoney(avgMensalRS)}</div></div>`;

    destroyChart('glpCozinhaCostChart');
    charts['glpCozinhaCostChart'] = new Chart(document.getElementById('glpCozinhaCostChart'), {
        type: 'bar',
        data: { labels: records.map(r => r.data), datasets: [{ label: 'Valor (R$)', data: records.map(r => r.valorRS), backgroundColor: 'rgba(239,68,68,0.6)', borderColor: 'rgba(239,68,68,1)', borderWidth: 1, borderRadius: 4 }] },
        options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } }, scales: { x: { ticks: { maxRotation: 45, maxTicksLimit: 15 } }, y: { beginAtZero: true } } }
    });

    destroyChart('glpCozinhaQtdChart');
    charts['glpCozinhaQtdChart'] = new Chart(document.getElementById('glpCozinhaQtdChart'), {
        type: 'line',
        data: { labels: records.map(r => r.data), datasets: [{ label: 'Qtd (Kg)', data: records.map(r => r.qtdKg), borderColor: '#ef4444', backgroundColor: 'rgba(239,68,68,0.1)', fill: true, tension: 0.3, pointRadius: 4, pointBackgroundColor: '#ef4444' }] },
        options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } }, scales: { x: { ticks: { maxRotation: 45, maxTicksLimit: 15 } }, y: { beginAtZero: true } } }
    });

    const tbody = document.querySelector('#glpCozinhaTable tbody');
    const allRecords = DASHBOARD_DATA.glpCozinha.records;
    tbody.innerHTML = records.map(r => {
        const idx = allRecords.indexOf(r);
        let anexoBtn = '-';
        if (r.anexoBase64) {
            const href = r.anexoBase64.startsWith('data:') ? r.anexoBase64 : `data:application/pdf;base64,${r.anexoBase64}`;
            anexoBtn = `<a href="${href}" download="${r.anexoFilename || 'comprovante.pdf'}" title="Baixar PDF" style="text-decoration:none; margin-right:8px; font-size:16px;">📄</a>`;
        } else if (r.anexo) {
            anexoBtn = `<a href="/${r.anexo}" target="_blank" title="Ver Arquivo" style="text-decoration:none; margin-right:8px; font-size:16px;">📄</a>`;
        }
        return `<tr><td>${r.data || '-'}</td><td>${r.empresa || '-'}</td><td>${r.nf || '-'}</td><td>${fmtNum(r.qtdKg)}</td><td>${r.especie || '-'}</td><td>${fmtMoney(r.valorRS)}</td><td>${r.dias || '-'}</td><td>${fmtNum(r.rsPorKg, 3)}</td><td>${anexoBtn}<button onclick="deleteRecord('glpCozinha', ${idx})" title="Excluir" style="background:none; border:none; cursor:pointer; font-size:16px; opacity:0.8; transition:0.2s;">🗑️</button></td></tr>`;
    }).join('');
}

// ============ GLP EMPILHADEIRA - Single filter ============
function initGLPEmpilhadeira() {
    const years = getYearsFromDates(DASHBOARD_DATA.glpEmpilhadeira.records);
    populateYearSelect('glpEmpilhadeiraPageYear', years, years[years.length - 1]);
    updateGLPEmpilhadeiraPage();
}

function updateGLPEmpilhadeiraPage() {
    const year = getSelectedYear('glpEmpilhadeiraPageYear');
    const records = DASHBOARD_DATA.glpEmpilhadeira.records.filter(r => r.data && r.data.startsWith(String(year)));
    const totalRS = records.reduce((s, r) => s + (r.valorRS || 0), 0);
    const totalKg = records.reduce((s, r) => s + (r.qtdKg || 0), 0);
    const avgPrice = records.filter(r => r.rsPorKg).reduce((s, r) => s + r.rsPorKg, 0) / (records.filter(r => r.rsPorKg).length || 1);
    const numMonths = new Set(records.map(r => r.data ? r.data.substring(5, 7) : null).filter(Boolean)).size || 1;
    const avgMensalRS = totalRS / numMonths;

    document.getElementById('glpEmpilhadeiraKpis').innerHTML = `
        <div class="kpi-card" style="--accent: var(--c-glp-empilhadeira)"><div class="kpi-label">Total Gasto ${year} (R$)</div><div class="kpi-value">${fmtMoney(totalRS)}</div></div>
        <div class="kpi-card" style="--accent: var(--c-glp-empilhadeira)"><div class="kpi-label">Total Consumido ${year} (Kg)</div><div class="kpi-value">${fmtNum(totalKg)}</div></div>
        <div class="kpi-card" style="--accent: var(--c-glp-empilhadeira)"><div class="kpi-label">Preço Médio R$/Kg</div><div class="kpi-value">${fmtMoney(avgPrice)}</div></div>
        <div class="kpi-card" style="--accent: var(--c-glp-empilhadeira)"><div class="kpi-label">Registros ${year}</div><div class="kpi-value">${records.length}</div></div>
        <div class="kpi-card" style="--accent: var(--c-glp-empilhadeira)"><div class="kpi-label">Custo Médio Mensal (R$)</div><div class="kpi-value">${fmtMoney(avgMensalRS)}</div></div>`;

    destroyChart('glpEmpilhadeiraCostChart');
    charts['glpEmpilhadeiraCostChart'] = new Chart(document.getElementById('glpEmpilhadeiraCostChart'), {
        type: 'bar',
        data: { labels: records.map(r => r.data), datasets: [{ label: 'Valor (R$)', data: records.map(r => r.valorRS), backgroundColor: 'rgba(16,185,129,0.6)', borderColor: 'rgba(16,185,129,1)', borderWidth: 1, borderRadius: 4 }] },
        options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } }, scales: { x: { ticks: { maxRotation: 45, maxTicksLimit: 15 } }, y: { beginAtZero: true } } }
    });

    destroyChart('glpEmpilhadeiraPriceChart');
    charts['glpEmpilhadeiraPriceChart'] = new Chart(document.getElementById('glpEmpilhadeiraPriceChart'), {
        type: 'line',
        data: { labels: records.map(r => r.data), datasets: [{ label: 'R$/Kg', data: records.map(r => r.rsPorKg), borderColor: '#10b981', backgroundColor: 'rgba(16,185,129,0.1)', fill: true, tension: 0.3, pointRadius: 4 }] },
        options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } }, scales: { x: { ticks: { maxRotation: 45, maxTicksLimit: 15 } }, y: { beginAtZero: true } } }
    });

    const tbody = document.querySelector('#glpEmpilhadeiraTable tbody');
    const allRecords = DASHBOARD_DATA.glpEmpilhadeira.records;
    tbody.innerHTML = records.map(r => {
        const idx = allRecords.indexOf(r);
        let anexoBtn = '-';
        if (r.anexoBase64) {
            const href = r.anexoBase64.startsWith('data:') ? r.anexoBase64 : `data:application/pdf;base64,${r.anexoBase64}`;
            anexoBtn = `<a href="${href}" download="${r.anexoFilename || 'comprovante.pdf'}" title="Baixar PDF" style="text-decoration:none; margin-right:8px; font-size:16px;">📄</a>`;
        } else if (r.anexo) {
            anexoBtn = `<a href="/${r.anexo}" target="_blank" title="Ver Arquivo" style="text-decoration:none; margin-right:8px; font-size:16px;">📄</a>`;
        }
        return `<tr><td>${r.data || '-'}</td><td>${r.empresa || '-'}</td><td>${r.nf || '-'}</td><td>${r.especie || '-'}</td><td>${fmtNum(r.qtdKg)}</td><td>${fmtMoney(r.valorRS)}</td><td>${r.dias || '-'}</td><td>${r.quantidade || '-'}</td><td>${fmtMoney(r.rsPorKg)}</td><td>${anexoBtn}<button onclick="deleteRecord('glpEmpilhadeira', ${idx})" title="Excluir" style="background:none; border:none; cursor:pointer; font-size:16px; opacity:0.8; transition:0.2s;">🗑️</button></td></tr>`;
    }).join('');
}

// ============ ÓLEO GERADOR - Single filter ============
function initOleo() {
    const years = getYearsFromDates(DASHBOARD_DATA.oleoGerador.records);
    populateYearSelect('oleoPageYear', years, years[years.length - 1]);
    updateOleoPage();
}

function updateOleoPage() {
    const year = getSelectedYear('oleoPageYear');
    const records = DASHBOARD_DATA.oleoGerador.records.filter(r => r.data && r.data.startsWith(String(year)));
    const totalRS = records.filter(r => r.valor).reduce((s, r) => s + r.valor, 0);
    const numMonths = new Set(records.map(r => r.data ? r.data.substring(5, 7) : null).filter(Boolean)).size || 1;
    const avgMensalRS = totalRS / numMonths;

    document.getElementById('oleoKpis').innerHTML = `
        <div class="kpi-card" style="--accent: var(--c-oleo)"><div class="kpi-label">Total Gasto ${year} (R$)</div><div class="kpi-value">${fmtMoney(totalRS)}</div></div>
        <div class="kpi-card" style="--accent: var(--c-oleo)"><div class="kpi-label">Abastecimentos ${year}</div><div class="kpi-value">${records.length}</div></div>
        <div class="kpi-card" style="--accent: var(--c-oleo)"><div class="kpi-label">Último Fornecedor</div><div class="kpi-value" style="font-size:16px">${records.length ? records[records.length - 1].fornecedor || '-' : '-'}</div></div>
        <div class="kpi-card" style="--accent: var(--c-oleo)"><div class="kpi-label">Último Registro</div><div class="kpi-value" style="font-size:16px">${records.length ? records[records.length - 1].data || '-' : '-'}</div></div>
        <div class="kpi-card" style="--accent: var(--c-oleo)"><div class="kpi-label">Custo Médio Mensal (R$)</div><div class="kpi-value">${fmtMoney(avgMensalRS)}</div></div>`;

    const costRecords = records.filter(r => r.valor);
    destroyChart('oleoCostChart');
    charts['oleoCostChart'] = new Chart(document.getElementById('oleoCostChart'), {
        type: 'bar',
        data: { labels: costRecords.map(r => r.data), datasets: [{ label: 'Valor (R$)', data: costRecords.map(r => r.valor), backgroundColor: 'rgba(249,115,22,0.6)', borderColor: 'rgba(249,115,22,1)', borderWidth: 1, borderRadius: 4 }] },
        options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } }, scales: { x: { ticks: { maxRotation: 45, maxTicksLimit: 10 } }, y: { beginAtZero: true } } }
    });

    const hoursRecords = records.filter(r => r.horasFuncionamento);
    destroyChart('oleoHoursChart');
    charts['oleoHoursChart'] = new Chart(document.getElementById('oleoHoursChart'), {
        type: 'line',
        data: { labels: hoursRecords.map(r => r.data), datasets: [{ label: 'Horas', data: hoursRecords.map(r => parseInt(r.horasFuncionamento) || 0), borderColor: '#f97316', backgroundColor: 'rgba(249,115,22,0.1)', fill: true, tension: 0.3, pointRadius: 4 }] },
        options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } }, scales: { x: { ticks: { maxRotation: 45, maxTicksLimit: 10 } } } }
    });

    const tbody = document.querySelector('#oleoTable tbody');
    const allRecords = DASHBOARD_DATA.oleoGerador.records;
    tbody.innerHTML = records.map(r => {
        const idx = allRecords.indexOf(r);
        let anexoBtn = '-';
        if (r.anexoBase64) {
            const href = r.anexoBase64.startsWith('data:') ? r.anexoBase64 : `data:application/pdf;base64,${r.anexoBase64}`;
            anexoBtn = `<a href="${href}" download="${r.anexoFilename || 'comprovante.pdf'}" title="Baixar PDF" style="text-decoration:none; margin-right:8px; font-size:16px;">📄</a>`;
        } else if (r.anexo) {
            anexoBtn = `<a href="/${r.anexo}" target="_blank" title="Ver Arquivo" style="text-decoration:none; margin-right:8px; font-size:16px;">📄</a>`;
        }
        return `<tr><td>${r.data || '-'}</td><td>${r.fornecedor || '-'}</td><td>${r.quantidade || '-'}</td><td>${fmtMoney(r.valor)}</td><td>${r.horasFuncionamento || '-'}</td><td>${fmtNum(r.consumoLitrosAcum)}</td><td>${fmtMoney(r.despesaOleoGerador)}</td><td>${anexoBtn}<button onclick="deleteRecord('oleo', ${idx})" title="Excluir" style="background:none; border:none; cursor:pointer; font-size:16px; opacity:0.8; transition:0.2s;">🗑️</button></td></tr>`;
    }).join('');
}

// ============ IMPRESSÕES - Single filter ============
function initImpressoes() {
    const years = getUniqueYears(DASHBOARD_DATA.impressoes.records);
    populateYearSelect('impressoesPageYear', years, years[years.length - 1]);
    updateImpressoesPage();
}

function updateImpressoesPage() {
    const year = getSelectedYear('impressoesPageYear');
    const sectorFilter = document.getElementById('impressoesSectorFilter').value;
    const typeFilter = document.getElementById('impressoesTypeFilter').value;
    const records = DASHBOARD_DATA.impressoes.records;
    let yearData = records.filter(r => r.ano === year);

    // Popula filtro de setor
    const sectorSelect = document.getElementById('impressoesSectorFilter');
    const currentSectorVal = sectorSelect.value;
    const allSectors = [...new Set(DASHBOARD_DATA.impressoes.sectors)].filter(s => !s.includes('devolvido')).sort();
    sectorSelect.innerHTML = '<option value="todos">Todos os Setores</option>' + allSectors.map(s => `<option value="${s}" ${s === currentSectorVal ? 'selected' : ''}>${s}</option>`).join('');

    // Filtra por setor
    if (sectorFilter !== 'todos') {
        yearData = yearData.filter(r => r.setor === sectorFilter);
    }

    // Função para pegar qtd conforme tipo
    const getQtd = (r) => {
        if (typeFilter === 'colorida') return r.qtdColorida || 0;
        if (typeFilter === 'pb') return r.qtdPB || 0;
        return (r.qtdColorida || 0) + (r.qtdPB || 0);
    };

    const totalQtd = yearData.reduce((s, r) => s + getQtd(r), 0);
    const totalVal = yearData.reduce((s, r) => s + (r.valor || 0), 0);
    const mesesComDados = [...new Set(yearData.map(r => r.mesIdx))].length;
    const mediaQtdMensal = mesesComDados > 0 ? totalQtd / mesesComDados : 0;
    const mediaCustoMensal = mesesComDados > 0 ? totalVal / mesesComDados : 0;
    const sectors = [...new Set(yearData.map(r => r.setor))];

    const typeLabel = typeFilter === 'colorida' ? 'Colorida' : typeFilter === 'pb' ? 'P&B' : 'Total';
    const sectorLabel = sectorFilter !== 'todos' ? sectorFilter : 'Todos os Setores';

    document.getElementById('impressoesKpis').innerHTML = `
        <div class="kpi-card" style="--accent: var(--c-impressoes)"><div class="kpi-label">Impressões Acumuladas ${year} (${typeLabel})</div><div class="kpi-value">${fmtNum(totalQtd, 0)}</div><div class="kpi-detail">${sectorLabel}</div></div>
        <div class="kpi-card" style="--accent: var(--c-impressoes)"><div class="kpi-label">Média Mensal (Impressões)</div><div class="kpi-value">${fmtNum(mediaQtdMensal, 0)}</div><div class="kpi-detail">${sectorLabel}</div></div>
        <div class="kpi-card" style="--accent: var(--c-impressoes)"><div class="kpi-label">Custo Total ${year} (R$)</div><div class="kpi-value">${fmtMoney(totalVal)}</div><div class="kpi-detail">${sectorLabel}</div></div>
        <div class="kpi-card" style="--accent: var(--c-impressoes)"><div class="kpi-label">Custo Médio Mensal (R$)</div><div class="kpi-value">${fmtMoney(mediaCustoMensal)}</div><div class="kpi-detail">${sectorLabel}</div></div>`;

    // Gráfico por setor - barras empilhadas colorida/PB
    const chartSectors = allSectors;
    const sectorColorida = chartSectors.map(sec => yearData.filter(r => r.setor === sec).reduce((s, r) => s + (r.qtdColorida || 0), 0));
    const sectorPB = chartSectors.map(sec => yearData.filter(r => r.setor === sec).reduce((s, r) => s + (r.qtdPB || 0), 0));

    destroyChart('impressoesSectorChart');
    charts['impressoesSectorChart'] = new Chart(document.getElementById('impressoesSectorChart'), {
        type: 'bar',
        data: {
            labels: chartSectors,
            datasets: [
                { label: 'Colorida', data: sectorColorida, backgroundColor: 'rgba(168,85,247,0.7)', borderColor: '#a855f7', borderWidth: 1, borderRadius: 4 },
                { label: 'Preto e Branco', data: sectorPB, backgroundColor: 'rgba(139,92,246,0.4)', borderColor: '#8b5cf6', borderWidth: 1, borderRadius: 4 }
            ]
        },
        options: { indexAxis: 'y', responsive: true, maintainAspectRatio: false, plugins: { legend: { display: true } }, scales: { x: { stacked: true, beginAtZero: true }, y: { stacked: true } } }
    });

    // Gráfico evolução mensal: Impressões (barras) vs Custo (linha)
    const monthlyQtd = MONTH_NAMES.map((_, i) => yearData.filter(r => r.mesIdx === i).reduce((s, r) => s + getQtd(r), 0));
    const monthlyCost = MONTH_NAMES.map((_, i) => yearData.filter(r => r.mesIdx === i).reduce((s, r) => s + (r.valor || 0), 0));
    // Acumulado
    let accQtd = 0;
    const monthlyQtdAcum = monthlyQtd.map(v => { accQtd += v; return accQtd; });

    destroyChart('impressoesMonthChart');
    charts['impressoesMonthChart'] = new Chart(document.getElementById('impressoesMonthChart'), {
        type: 'bar',
        data: {
            labels: MONTH_NAMES,
            datasets: [
                { label: `Impressões ${typeLabel}`, data: monthlyQtd, backgroundColor: 'rgba(168,85,247,0.6)', borderColor: '#a855f7', borderWidth: 1, borderRadius: 4, yAxisID: 'y', order: 2 },
                { label: `Custo (R$)`, data: monthlyCost, type: 'line', borderColor: '#f59e0b', backgroundColor: 'rgba(245,158,11,0.1)', fill: false, tension: 0.4, pointRadius: 5, pointBackgroundColor: '#f59e0b', borderWidth: 2, yAxisID: 'y1', order: 1 }
            ]
        },
        options: {
            responsive: true, maintainAspectRatio: false,
            plugins: { legend: { display: true } },
            scales: {
                y: { beginAtZero: true, position: 'left', title: { display: true, text: 'Impressões', color: '#a855f7' }, ticks: { color: '#a855f7' } },
                y1: { beginAtZero: true, position: 'right', title: { display: true, text: 'Custo (R$)', color: '#f59e0b' }, ticks: { color: '#f59e0b' }, grid: { drawOnChartArea: false } }
            }
        }
    });

    // Tabela
    const tbody = document.querySelector('#impressoesTable tbody');
    tbody.innerHTML = yearData.map(r => {
        const idx = records.indexOf(r);
        const total = (r.qtdColorida || 0) + (r.qtdPB || 0);
        let anexoBtn = '-';
        if (r.anexoBase64) {
            const href = r.anexoBase64.startsWith('data:') ? r.anexoBase64 : `data:application/pdf;base64,${r.anexoBase64}`;
            anexoBtn = `<a href="${href}" download="${r.anexoFilename || 'comprovante.pdf'}" title="Baixar PDF" style="text-decoration:none; margin-right:8px; font-size:16px;">📄</a>`;
        } else if (r.anexo) {
            anexoBtn = `<a href="/${r.anexo}" target="_blank" title="Ver Arquivo" style="text-decoration:none; margin-right:8px; font-size:16px;">📄</a>`;
        }
        return `<tr><td>${r.setor}</td><td>${r.mes}</td><td>${r.ano}</td><td>${fmtNum(r.qtdColorida || 0, 0)}</td><td>${fmtNum(r.qtdPB || 0, 0)}</td><td>${fmtNum(total, 0)}</td><td>${fmtMoney(r.valor)}</td><td>${anexoBtn}<button onclick="deleteRecord('impressoes', ${idx})" title="Excluir" style="background:none; border:none; cursor:pointer; font-size:16px; opacity:0.8; transition:0.2s;">🗑️</button></td></tr>`;
    }).join('');
}

// ============ MODAL / ADD RECORDS ============
function getFormConfigs() {
    return {
        energia: {
            title: '⚡ Novo Registro de Energia',
            fields: [
                { name: 'mes', label: 'Mês', type: 'select', options: MONTH_FULL },
                { name: 'ano', label: 'Ano', type: 'number', placeholder: '2025' },
                { name: 'valorRS', label: 'Valor (R$)', type: 'number', step: '0.01' },
                { name: 'kwh', label: 'kWh', type: 'number' },
                { name: 'dias', label: 'Dias', type: 'number' },
                { name: 'rsKwh', label: 'R$/kWh', type: 'number', step: '0.0001' }
            ]
        },
        agua: {
            title: '💧 Novo Registro de Água',
            fields: [
                { name: 'mes', label: 'Mês', type: 'select', options: MONTH_FULL },
                { name: 'ano', label: 'Ano', type: 'number', placeholder: '2025' },
                { name: 'consumoM3', label: 'Consumo (m³)', type: 'number' },
                { name: 'valorRS', label: 'Valor (R$)', type: 'number', step: '0.01' },
                { name: 'dias', label: 'Dias', type: 'number' },
                { name: 'm3Dia', label: 'm³/dia', type: 'number', step: '0.01' },
                { name: 'rsPorM3', label: 'R$/m³', type: 'number', step: '0.01' }
            ]
        },
        glpCozinha: {
            title: '🔥 Novo Registro GLP Cozinha',
            fields: [
                { name: 'data', label: 'Data', type: 'date' },
                { name: 'empresa', label: 'Empresa', type: 'text' },
                { name: 'nf', label: 'NF', type: 'text' },
                { name: 'qtdKg', label: 'Quantidade (Kg)', type: 'number' },
                { name: 'especie', label: 'Espécie', type: 'text', placeholder: 'GRANEL' },
                { name: 'valorRS', label: 'Valor (R$)', type: 'number', step: '0.01' },
                { name: 'dias', label: 'Dias', type: 'number' },
                { name: 'rsPorKg', label: 'R$/Kg', type: 'number', step: '0.001' }
            ]
        },
        glpEmpilhadeira: {
            title: '🏗️ Novo Registro GLP Empilhadeira',
            fields: [
                { name: 'data', label: 'Data', type: 'date' },
                { name: 'empresa', label: 'Empresa', type: 'text' },
                { name: 'nf', label: 'NF', type: 'text' },
                { name: 'especie', label: 'Espécie', type: 'text' },
                { name: 'qtdKg', label: 'Qtd (Kg)', type: 'number' },
                { name: 'valorRS', label: 'Valor (R$)', type: 'number', step: '0.01' },
                { name: 'dias', label: 'Dias', type: 'number' },
                { name: 'quantidade', label: 'Quantidade Unidades', type: 'number' },
                { name: 'rsPorKg', label: 'R$/Kg', type: 'number', step: '0.01' }
            ]
        },
        oleo: {
            title: '⛽ Novo Registro Óleo Gerador',
            fields: [
                { name: 'data', label: 'Data', type: 'date' },
                { name: 'fornecedor', label: 'Fornecedor', type: 'text' },
                { name: 'quantidade', label: 'Quantidade', type: 'text', placeholder: '1000 L' },
                { name: 'valor', label: 'Valor (R$)', type: 'number', step: '0.01' },
                { name: 'horasFuncionamento', label: 'Horas Funcionamento', type: 'text' },
                { name: 'consumoLitrosAcum', label: 'Consumo Litros Acum.', type: 'number' },
                { name: 'despesaOleoGerador', label: 'Despesa Óleo Gerador', type: 'number', step: '0.01' }
            ]
        },
        impressoes: {
            title: '🖨️ Novo Registro de Impressões',
            fields: [
                { name: 'setor', label: 'Setor', type: 'select', options: DASHBOARD_DATA ? [...new Set(DASHBOARD_DATA.impressoes.sectors)] : [] },
                { name: 'mes', label: 'Mês', type: 'select', options: MONTH_FULL },
                { name: 'ano', label: 'Ano', type: 'number', placeholder: '2025' },
                { name: 'qtdColorida', label: 'Qtd Impressões Coloridas', type: 'number', placeholder: '0' },
                { name: 'qtdPB', label: 'Qtd Impressões Preto e Branco', type: 'number', placeholder: '0' },
                { name: 'valor', label: 'Valor (R$)', type: 'number', step: '0.01' }
            ]
        }
    };
}

let currentModalCategory = null;

function openModal(category) {
    try {
        console.log('openModal chamado com categoria:', category);
        currentModalCategory = category;
        const config = getFormConfigs()[category];
        if (!config) {
            console.error('Categoria não encontrada em FORM_CONFIGS:', category);
            showToast('Erro: categoria não encontrada.');
            return;
        }
        document.getElementById('modalTitle').textContent = config.title;
        document.getElementById('modalFields').innerHTML = config.fields.map(f => {
            if (f.type === 'select') {
                return `<div class="form-group"><label for="field-${f.name}">${f.label}</label><select id="field-${f.name}" name="${f.name}" required><option value="">Selecione...</option>${f.options.map(o => `<option value="${o}">${o}</option>`).join('')}</select></div>`;
            }
            const isMoney = f.step && (f.name.includes('valor') || f.name.includes('rsKwh') || f.name.includes('rsPorM3') || f.name.includes('rsPorKg') || f.name.includes('despesa') || f.name === 'valor');
            if (isMoney) {
                return `<div class="form-group"><label for="field-${f.name}">${f.label}</label><input type="text" id="field-${f.name}" name="${f.name}" placeholder="${f.placeholder || '0,00'}" data-money="true" inputmode="decimal"></div>`;
            }
            return `<div class="form-group"><label for="field-${f.name}">${f.label}</label><input type="${f.type}" id="field-${f.name}" name="${f.name}" placeholder="${f.placeholder || ''}" step="${f.step || ''}"></div>`;
        }).join('');
        // Aplica máscara de moeda nos campos marcados
        document.querySelectorAll('#modalFields input[data-money="true"]').forEach(input => {
            input.addEventListener('input', formatMoneyInput);
        });
        document.getElementById('modalOverlay').classList.add('active');
        console.log('Modal aberto com sucesso');
    } catch (err) {
        console.error('Erro ao abrir modal:', err);
        alert('Erro ao abrir formulário: ' + err.message);
    }
}

function closeModal() {
    document.getElementById('modalOverlay').classList.remove('active');
    currentModalCategory = null;
}

async function submitRecord(e) {
    e.preventDefault();
    const category = currentModalCategory;
    const config = getFormConfigs()[category];
    const record = {};
    config.fields.forEach(f => {
        const el = document.getElementById(`field-${f.name}`);
        let val = el.value;
        if (el.dataset.money === 'true') {
            // Remove formatação de moeda: 1.234,56 -> 1234.56
            val = val.replace(/\./g, '').replace(',', '.');
            val = val ? parseFloat(val) : null;
        } else if (f.type === 'number') {
            val = val ? parseFloat(val) : null;
        }
        record[f.name] = val;
    });
    if (record.mes) {
        const idx = MONTH_FULL.indexOf(record.mes);
        if (idx >= 0) record.mesIdx = idx;
        else { const idx2 = MONTH_NAMES.indexOf(record.mes); if (idx2 >= 0) record.mesIdx = idx2; }
    }

    try {
        // Se houver arquivo anexo (PDF selecionado na modal)
        const fileInput = document.getElementById('modalAnexo');
        if (fileInput && fileInput.files.length > 0) {
            const file = fileInput.files[0];
            record.anexoFilename = file.name;
            record.anexoBase64 = await new Promise((resolve, reject) => {
                const reader = new FileReader();
                reader.onload = () => resolve(reader.result);
                reader.onerror = error => reject(error);
                reader.readAsDataURL(file);
            });
        }

        const payload = {
            category: category,
            data: record
        };
        const res = await fetch('/api/add', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
        });
        const result = await res.json();

        if (result.status === 'success') {
            closeModal();
            showToast('Registro salvo no banco de dados com sucesso!');
            // Recarrega todos os dados do banco
            await loadDashboardData();
        } else {
            console.error(result);
            showToast('Erro ao salvar no banco de dados.');
        }
    } catch (err) {
        console.error(err);
        showToast('Erro de conexão ao salvar.');
    }
}

function refreshSection(category) {
    switch (category) {
        case 'energia': updateEnergiaPage(); break;
        case 'agua': updateAguaPage(); break;
        case 'glpCozinha': updateGLPCozinhaPage(); break;
        case 'glpEmpilhadeira': updateGLPEmpilhadeiraPage(); break;
        case 'oleo': updateOleoPage(); break;
        case 'impressoes': updateImpressoesPage(); break;
    }
    renderOverview();
}

async function deleteRecord(category, index) {
    if (confirm('Tem certeza que deseja excluir permanentemente este registro? Todos os gráficos serão atualizados.')) {
        const dataKey = category === 'oleo' ? 'oleoGerador' : category;
        const targetRecord = DASHBOARD_DATA[dataKey].records[index];

        try {
            const payload = {
                category: category,
                id: targetRecord.id
            };
            const res = await fetch('/api/delete', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });
            const result = await res.json();

            if (result.status === 'success') {
                showToast('Trilha apagada e dashboard recalculado!');
                // Recarrega todos os dados do banco
                await loadDashboardData();
            } else {
                console.error(result);
                showToast('Erro ao remover no banco de dados.');
            }
        } catch (err) {
            console.error(err);
            showToast('Erro de conexão ao excluir.');
        }
    }
}

// ============ PRINT REPORT ============
function printReport(sectionId) {
    // Navigate to the correct section first
    const sectionMap = {
        'section-overview': 'overview',
        'section-energia': 'energia',
        'section-agua': 'agua',
        'section-glp-cozinha': 'glp-cozinha',
        'section-glp-empilhadeira': 'glp-empilhadeira',
        'section-oleo': 'oleo',
        'section-impressoes': 'impressoes'
    };

    const navSection = sectionMap[sectionId];
    if (navSection && navSection !== activeSection) {
        navigateTo(navSection);
    }

    const section = document.getElementById(sectionId);
    if (!section) return;

    // Force all Chart.js instances to update/resize before capturing
    if (typeof Chart !== 'undefined') {
        Chart.helpers.each(Chart.instances, function (instance) {
            if (instance && instance.resize) {
                instance.resize();
                instance.update('none');
            }
        });
    }

    // Delay to let charts fully re-render after resize
    setTimeout(() => {
        const now = new Date();
        const dateStr = now.toLocaleDateString('pt-BR', {
            day: '2-digit', month: '2-digit', year: 'numeric',
            hour: '2-digit', minute: '2-digit'
        });
        section.setAttribute('data-print-date', dateStr);

        // Convert all Chart.js canvases to images for reliable print
        const canvasElements = section.querySelectorAll('canvas');
        const replacedCanvases = [];

        canvasElements.forEach(canvas => {
            try {
                // Only convert visible canvases with actual content
                if (canvas.width > 0 && canvas.height > 0) {
                    const img = document.createElement('img');
                    img.src = canvas.toDataURL('image/png', 1.0);
                    img.style.width = '100%';
                    img.style.height = 'auto';
                    img.style.maxHeight = '260px';
                    img.style.objectFit = 'contain';
                    img.className = 'print-chart-img';
                    canvas.style.display = 'none';
                    canvas.parentNode.insertBefore(img, canvas.nextSibling);
                    replacedCanvases.push({ canvas, img });
                }
            } catch (e) {
                console.warn('Erro ao converter canvas para impressão:', e);
            }
        });

        // Wait for images to render, then print
        setTimeout(() => {
            window.print();

            // Restore canvases after print dialog closes
            setTimeout(() => {
                replacedCanvases.forEach(({ canvas, img }) => {
                    canvas.style.display = '';
                    if (img.parentNode) img.parentNode.removeChild(img);
                });
            }, 1000);
        }, 600);
    }, 800);
}


// ============ TEXT FILTERING ============
function filterTable(tableId, query) {
    const table = document.getElementById(tableId);
    if (!table) return;
    const bodyRows = table.querySelectorAll('tbody tr');
    const lowerQuery = query.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');

    bodyRows.forEach(row => {
        const text = row.textContent.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
        if (text.includes(lowerQuery)) {
            row.style.display = '';
        } else {
            row.style.display = 'none';
        }
    });
}

// Globals for Energia PDF upload attachment
window.currentEnergiaPdfBase64 = null;
window.currentEnergiaPdfFilename = null;

// ============ PDF PARSING (LIGHT RIO DE JANEIRO) ============
function handlePDFUpload(event) {
    const file = event.target.files[0];
    if (!file || file.type !== 'application/pdf') {
        showToast('Por favor, selecione um arquivo PDF válido.');
        return;
    }

    // Save for uploading to backend later
    window.currentEnergiaPdfFilename = file.name;
    const b64Reader = new FileReader();
    b64Reader.onload = function (e) {
        window.currentEnergiaPdfBase64 = e.target.result;
    };
    b64Reader.readAsDataURL(file);

    const reader = new FileReader();
    reader.onload = function () {
        const typedarray = new Uint8Array(this.result);

        pdfjsLib.getDocument(typedarray).promise.then(function (pdf) {
            let numPages = pdf.numPages;
            let textPromises = [];
            for (let i = 1; i <= numPages; i++) {
                textPromises.push(pdf.getPage(i).then(page => page.getTextContent()).then(content => content.items.map(item => item.str).join(' ')));
            }
            Promise.all(textPromises).then(texts => {
                const fullText = texts.join('\n');
                parseLightPDF(fullText);
            });
        }).catch(err => {
            console.error('Erro ao ler PDF:', err);
            showToast('Não foi possível ler o PDF. Verifique se o arquivo não está corrompido.');
        });
    };
    reader.readAsArrayBuffer(file);
    // reseta o input
    event.target.value = '';
}

function parseLightPDF(text) {
    document.getElementById('pdfRawText').textContent = text.substring(0, 2000) + '...\n\n(Continua...)';

    // Mês/Ano: ex. "JAN/2025"
    let mes = "Janeiro", ano = new Date().getFullYear();
    let dias = 30;
    let valor = 0;

    // Busca pela super linha no cabeçalho Light ex: DEZ/2025 09/01/2026 R$22.423,8630/11/2025 31/12/2025 31
    const matchHeader = text.match(/([A-Z]{3})\/(\d{4})\s+\d{2}\/\d{2}\/\d{4}\s+R\$([\d.]+,\d{2})\d{2}\/\d{2}\/\d{4}\s+\d{2}\/\d{2}\/\d{4}\s+(\d{1,2})/i);

    if (matchHeader) {
        const mesStr = matchHeader[1].toUpperCase();
        const mapMeses = { 'JAN': 'Janeiro', 'FEV': 'Fevereiro', 'MAR': 'Março', 'ABR': 'Abril', 'MAI': 'Maio', 'JUN': 'Junho', 'JUL': 'Julho', 'AGO': 'Agosto', 'SET': 'Setembro', 'OUT': 'Outubro', 'NOV': 'Novembro', 'DEZ': 'Dezembro' };
        if (mapMeses[mesStr]) mes = mapMeses[mesStr];
        ano = parseInt(matchHeader[2]);
        valor = parseFloat(matchHeader[3].replace(/\./g, '').replace(',', '.'));
        dias = parseInt(matchHeader[4]);
    } else {
        // Fallbacks
        const matchRef = text.match(/([A-Z][a-z]{2})\/(\d{4})/i) || text.match(/Mês\/Ano\s*:\s*([A-Za-z]+)\s*\/\s*(\d{4})/i);
        if (matchRef) {
            const mesStr = matchRef[1].toUpperCase();
            const mapMeses = { 'JAN': 'Janeiro', 'FEV': 'Fevereiro', 'MAR': 'Março', 'ABR': 'Abril', 'MAI': 'Maio', 'JUN': 'Junho', 'JUL': 'Julho', 'AGO': 'Agosto', 'SET': 'Setembro', 'OUT': 'Outubro', 'NOV': 'Novembro', 'DEZ': 'Dezembro' };
            if (mapMeses[mesStr]) mes = mapMeses[mesStr];
            ano = parseInt(matchRef[2]);
        }

        const matchValor = text.match(/TOTAL\s+A\s+PAGAR\s+\(R\$\)\s*([\d.]+,\d{2})/i) || text.match(/R\$([\d.]+,\d{2})/) || text.match(/TOTAL\s*\(?R\$\)?\s*([\d.]+,\d{2})/i);
        if (matchValor) {
            valor = parseFloat(matchValor[1].replace(/\./g, '').replace(',', '.'));
        } else {
            const matchValorFim = text.match(/(\d{1,3}(?:\.\d{3})*,\d{2})\n$/);
            if (matchValorFim) valor = parseFloat(matchValorFim[1].replace(/\./g, '').replace(',', '.'));
        }

        const matchDias = text.match(/N[º°]?\s+DE\s+DIAS\s+(\d+)/i) || text.match(/Dias\s*(?:de\s*(?:Consumo|faturamento))?\s*[:\-]?\s*(\d{2})/i) || text.match(/DIAS\s+(\d{1,2})/i);
        if (matchDias) {
            dias = parseInt(matchDias[1]);
        } else {
            // Conta de Luz Light Costuma listar Data Início, Fim e Dias, ex: 30/11/2025 31/12/2025 31
            const matchDatas = text.match(/\d{2}\/\d{2}\/\d{4}\s+\d{2}\/\d{2}\/\d{4}\s+(\d{1,2})\b/);
            if (matchDatas) {
                dias = parseInt(matchDatas[1]);
            }
        }
    }

    // kWh (Contemplando faturas Convencionais e Pós-Tarifárias)
    let kwh = 0;
    const matchForaPonta = text.match(/Comp\.?\s*Encargo-Kwh\s+Fora\s+Ponta\s+[\d.]+\s+[\d.]+\s+[\d,]+\s+([\d.]+)/i);
    const matchPonta = text.match(/Comp\.?\s*Encargo-Kwh\s+Ponta\s+[\d.]+\s+[\d.]+\s+[\d,]+\s+([\d.]+)/i);

    if (matchForaPonta) kwh += parseInt(matchForaPonta[1].replace(/\./g, ''));
    if (matchPonta) kwh += parseInt(matchPonta[1].replace(/\./g, ''));

    if (kwh === 0) {
        // Fallbacks usuais (Grupo B)
        const matchKwh = text.match(/Consumo\s*kwh\s*(\d+)/i) || text.match(/Consumo.*?(\d+)\s*kWh/i) || text.match(/TOTAL\s*DA\s*FATURA\s*.*?(\d+)\s*kWh/i);
        if (matchKwh) {
            kwh = parseInt(matchKwh[1]);
        }
    }

    let rsKwh = kwh > 0 ? valor / kwh : 0;

    document.getElementById('pdf-mes').value = mes;
    document.getElementById('pdf-ano').value = ano;
    document.getElementById('pdf-valor').value = valor.toFixed(2);
    document.getElementById('pdf-kwh').value = kwh;
    document.getElementById('pdf-dias').value = dias;
    document.getElementById('pdf-rskwh').value = rsKwh.toFixed(4);

    document.getElementById('pdfConfirmOverlay').classList.add('active');
}

function closePdfConfirm() {
    document.getElementById('pdfConfirmOverlay').classList.remove('active');
}

async function confirmPdfImport() {
    const mes = document.getElementById('pdf-mes').value;
    const ano = parseInt(document.getElementById('pdf-ano').value);
    const valor = parseFloat(document.getElementById('pdf-valor').value);
    const kwh = parseFloat(document.getElementById('pdf-kwh').value);
    const dias = parseInt(document.getElementById('pdf-dias').value);
    const rsKwh = parseFloat(document.getElementById('pdf-rskwh').value);

    // SE isFaturaMode for verdadeiro, significa que abrimos essa janela DENTRO da tela de faturas de um mês X.
    const isFaturaMode = currentEnergiaId !== null;

    if (isFaturaMode) {
        // Tentar salvar como SUB-FATURA do Master ID
        const recordFatura = {
            energia_id: currentEnergiaId,
            fornecedor: 'Light', // Por padrão a importação PDF é Light
            valor: valor,
            kwh: kwh,
            anexoBase64: window.currentEnergiaPdfBase64,
            anexoFilename: window.currentEnergiaPdfFilename
        };

        try {
            const res = await fetch('/api/energia/faturas', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(recordFatura)
            });
            const result = await res.json();
            if (result.status === 'success') {
                closePdfConfirm();
                showToast('Fatura extra anexada com sucesso e somada ao mês!');
                await loadFaturas(); // Recarrega a tabela de faturas
            } else {
                showToast('Erro ao salvar fatura: ' + (result.message || ''));
            }
        } catch (err) {
            console.error(err);
            showToast('Erro de conexão ao salvar fatura extra.');
        }

    } else {
        // Modo Cadastro Novo Mês (Pai) - Verifica se aquele mês mestre já existe
        const exists = DASHBOARD_DATA.energia.records.some(r => r.mes === mes && r.ano === ano);
        if (exists) {
            document.getElementById('pdfDuplicateMsg').textContent = `Já existe um registro de Energia para ${mes}/${ano} no painel mestre.`;
            document.getElementById('pdfDuplicateDetails').innerHTML = `Tente usar o botão "Gerenciar Faturas (📁)" neste mês da tabela para anexar faturas complementares (enel/light) sem duplicar linha pai!`;
            document.getElementById('pdfDuplicateOverlay').classList.add('active');
            closePdfConfirm();
            return;
        }

        const record = {
            mes: mes,
            mesIdx: MONTH_FULL.indexOf(mes) > -1 ? MONTH_FULL.indexOf(mes) : MONTH_NAMES.indexOf(mes),
            ano: ano,
            valorRS: valor,
            kwh: kwh,
            dias: dias,
            rsKwh: rsKwh,
            anexoBase64: window.currentEnergiaPdfBase64,
            anexoFilename: window.currentEnergiaPdfFilename
        };

        try {
            const res = await fetch('/api/add', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ category: 'energia', data: record })
            });
            const result = await res.json();
            if (result.status === 'success') {
                closePdfConfirm();
                showToast('Conta PDF importada e salva no banco com sucesso (Novo Mês)!');
                await loadDashboardData();
            } else {
                console.error(result);
                showToast('Erro ao salvar conta PDF no banco.');
            }
        } catch (err) {
            console.error(err);
            showToast('Erro de conexão ao salvar conta PDF.');
        }
    }
}

function closePdfDuplicate() {
    const overlay = document.getElementById('pdfDuplicateOverlay');
    if (overlay) {
        overlay.classList.remove('active');
    }
}

// Globals for PDF upload attachment
window.currentAguaPdfBase64 = null;
window.currentAguaPdfFilename = null;

// ============ ÁGUA PDF PARSING (ÁGUAS DO RIO) ============
function handleAguaPDFUpload(event) {
    const file = event.target.files[0];
    if (!file || file.type !== 'application/pdf') {
        showToast('Por favor, selecione um arquivo PDF válido.');
        return;
    }

    // Save for uploading to backend later
    window.currentAguaPdfFilename = file.name;
    const b64Reader = new FileReader();
    b64Reader.onload = function (e) {
        window.currentAguaPdfBase64 = e.target.result;
    };
    b64Reader.readAsDataURL(file);

    const reader = new FileReader();
    reader.onload = function () {
        const typedarray = new Uint8Array(this.result);

        pdfjsLib.getDocument(typedarray).promise.then(function (pdf) {
            let numPages = pdf.numPages;
            let textPromises = [];
            for (let i = 1; i <= numPages; i++) {
                textPromises.push(pdf.getPage(i).then(page => page.getTextContent()).then(content => content.items.map(item => item.str).join(' ')));
            }
            Promise.all(textPromises).then(texts => {
                const fullText = texts.join('\n');
                parseAguaPDF(fullText);
            });
        }).catch(err => {
            console.error('Erro ao ler PDF de Água:', err);
            showToast('Não foi possível ler o PDF. Verifique se o arquivo não está corrompido.');
        });
    };
    reader.readAsArrayBuffer(file);
    event.target.value = '';
}

function parseAguaPDF(text) {
    document.getElementById('aguaPdfRawText').textContent = text.substring(0, 2000) + '...\n\n(Continua...)';

    // Regex Águas do Rio
    let mes = "Janeiro", ano = new Date().getFullYear();
    const matchRef = text.match(/REFERÊNCIA\s+([A-Z][a-z]{2})\/(\d{4})/i) || text.match(/([A-Z][a-z]{2})\/(\d{4})/i);
    if (matchRef) {
        const mesStr = matchRef[1].toUpperCase();
        const mapMeses = { 'JAN': 'Janeiro', 'FEV': 'Fevereiro', 'MAR': 'Março', 'ABR': 'Abril', 'MAI': 'Maio', 'JUN': 'Junho', 'JUL': 'Julho', 'AGO': 'Agosto', 'SET': 'Setembro', 'OUT': 'Outubro', 'NOV': 'Novembro', 'DEZ': 'Dezembro' };
        if (mapMeses[mesStr]) mes = mapMeses[mesStr];
        ano = parseInt(matchRef[2]);
    }

    let consumoM3 = 0;
    let dias = 30;

    // Captura baseada no bloco LEITURA NORMAL
    const matchAposLeitura = text.match(/LEITURA\s*NORMAL[\s\S]*?0\s+(\d+)\s+(\d+)\s+(\d{1,2})\b/i);
    if (matchAposLeitura) {
        consumoM3 = parseInt(matchAposLeitura[1]);
        dias = parseInt(matchAposLeitura[3]);
    } else {
        const matchConsumo = text.match(/CONSUMO\s+FATURAD(?:O|IO)\s+MÉDIA\s+(\d+)/i) || text.match(/CONSUMO\s*MEDIDO\s*EM\s*M3.*?(\d+)\s/i) || text.match(/FATURADO\s+\d+\s+(\d+)\s+/i);
        if (matchConsumo) {
            consumoM3 = parseInt(matchConsumo[1]);
        }
    }

    let valor = 0;
    const matchValor = text.match(/(\d{1,3}(?:\.\d{3})*,\d{2})\s*\nICMS/i) || text.match(/(\d{1,3}(?:\.\d{3})*,\d{2})\s*(?:\nVIA DO CLIENTE|VIA DO CLIENTE)/i) || text.match(/TOTAL\s*A\s*PAGAR.*?(\d{1,3}(?:\.\d{3})*,\d{2})/i) || text.match(/TOTAL\s*\(R\$\).*?(\d{1,3}(?:\.\d{3})*,\d{2})/i);
    if (matchValor) {
        valor = parseFloat(matchValor[1].replace(/\./g, '').replace(',', '.'));
    }

    if (dias === 30 || dias === 0) {
        const matchDias = text.match(/N[º°]\s+DE\s+DIAS\s+(\d+)/i) || text.match(/N[º°]\s*DE\s*DIAS\s*.*?CONSUMO.*?(\d+)\s+(\d+)\s+(\d+)\s+(\d+)/i) || text.match(/LEITURA\s*NORMAL\s+\d+\s+\d+\s+\d+\s+(\d+)/i);
        if (matchDias) {
            dias = parseInt(matchDias[1] || matchDias[4]);
        }
    }

    let m3Dia = consumoM3 > 0 && dias > 0 ? consumoM3 / dias : 0;
    let rsPorM3 = consumoM3 > 0 ? valor / consumoM3 : 0;

    document.getElementById('agua-pdf-mes').value = mes;
    document.getElementById('agua-pdf-ano').value = ano;
    document.getElementById('agua-pdf-consumo').value = consumoM3;
    document.getElementById('agua-pdf-valor').value = valor.toFixed(2);
    document.getElementById('agua-pdf-dias').value = dias;
    document.getElementById('agua-pdf-m3dia').value = m3Dia.toFixed(2);
    document.getElementById('agua-pdf-rsm3').value = rsPorM3.toFixed(2);

    document.getElementById('aguaPdfConfirmOverlay').classList.add('active');
}

function closeAguaPdfConfirm() {
    document.getElementById('aguaPdfConfirmOverlay').classList.remove('active');
}

async function confirmAguaPdfImport() {
    const mes = document.getElementById('agua-pdf-mes').value;
    const ano = parseInt(document.getElementById('agua-pdf-ano').value);
    const consumoM3 = parseFloat(document.getElementById('agua-pdf-consumo').value);
    const valor = parseFloat(document.getElementById('agua-pdf-valor').value);
    const dias = parseInt(document.getElementById('agua-pdf-dias').value);
    const m3Dia = parseFloat(document.getElementById('agua-pdf-m3dia').value);
    const rsPorM3 = parseFloat(document.getElementById('agua-pdf-rsm3').value);

    const exists = DASHBOARD_DATA.agua.records.some(r => r.mes === mes && r.ano === ano);
    if (exists) {
        document.getElementById('aguaPdfDuplicateMsg').textContent = `Já existe um registro de Água para ${mes}/${ano}.`;
        document.getElementById('aguaPdfDuplicateDetails').innerHTML = `Verifique na tabela para garantir de que não está faturando duas vezes.`;
        document.getElementById('aguaPdfDuplicateOverlay').classList.add('active');
        closeAguaPdfConfirm();
        return;
    }

    const record = {
        mes: mes,
        mesIdx: MONTH_FULL.indexOf(mes) > -1 ? MONTH_FULL.indexOf(mes) : MONTH_NAMES.indexOf(mes),
        ano: ano,
        consumoM3: consumoM3,
        valorRS: valor,
        dias: dias,
        m3Dia: m3Dia,
        rsPorM3: rsPorM3,
        anexoBase64: window.currentAguaPdfBase64,
        anexoFilename: window.currentAguaPdfFilename
    };

    try {
        const res = await fetch('/api/add', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ category: 'agua', data: record })
        });
        const result = await res.json();
        if (result.status === 'success') {
            closeAguaPdfConfirm();
            showToast('Conta de Água PDF importada e salva no banco com sucesso!');
            await loadDashboardData();
        } else {
            console.error(result);
            showToast('Erro ao salvar conta de Água no banco.');
        }
    } catch (err) {
        console.error(err);
        showToast('Erro de conexão ao salvar conta de Água.');
    }
}

function closeAguaPdfDuplicate() {
    const overlay = document.getElementById('aguaPdfDuplicateOverlay');
    if (overlay) {
        overlay.classList.remove('active');
    }
}

// ============ GERENCIAMENTO DE FATURAS (SUB-ABA ENERGIA) ============
let currentEnergiaId = null;
let currentEnergiaMes = null;
let currentEnergiaAno = null;

async function openEnergiaFaturas(energiaId, mes, ano) {
    currentEnergiaId = energiaId;
    currentEnergiaMes = mes;
    currentEnergiaAno = ano;

    document.getElementById('faturasMesLabel').textContent = `${mes}/${ano}`;

    // Switch views
    document.getElementById('energiaMainContainer').style.display = 'none';
    document.getElementById('energiaFaturasContainer').style.display = 'block';

    await loadFaturas();
}

function closeEnergiaFaturas() {
    currentEnergiaId = null;
    currentEnergiaMes = null;
    currentEnergiaAno = null;

    document.getElementById('energiaFaturasContainer').style.display = 'none';
    document.getElementById('energiaMainContainer').style.display = 'block';

    // Recarregar os dados do dashboard principal para refletir possíveis somatórias da sub-aba
    loadDashboardData();
}

async function loadFaturas() {
    if (!currentEnergiaId) return;

    try {
        const res = await fetch(`/api/energia/faturas/${currentEnergiaId}`);
        const result = await res.json();

        if (result.status === 'success') {
            const faturas = result.data;
            const tbody = document.querySelector('#faturasTable tbody');

            let totalVal = 0;
            let totalKwh = 0;

            tbody.innerHTML = faturas.map(f => {
                totalVal += parseFloat(f.valor);
                totalKwh += parseFloat(f.kwh || 0);

                const dataCriacao = new Date(f.criado_em).toLocaleDateString();
                // Botão de ver comprovante (que agora é base64 ou link antigo)
                let btnComprovante = '-';
                if (f.anexoBase64) {
                    const fname = (f.anexoFilename && f.anexoFilename !== 'null') ? f.anexoFilename : 'fatura_energia.pdf';
                    // Caso seja base64 no banco
                    if (f.anexoBase64.startsWith('data:')) {
                        btnComprovante = `<a href="${f.anexoBase64}" download="${fname}" title="Baixar/Ver Comprovante" style="text-decoration:none; font-size:16px;">📄</a>`;
                    } else {
                        // Fallback caso falte o prefixo
                        btnComprovante = `<a href="data:application/pdf;base64,${f.anexoBase64}" download="${fname}" title="Baixar/Ver Comprovante" style="text-decoration:none; font-size:16px;">📄</a>`;
                    }
                } else if (f.anexoFilename && !f.anexoBase64) {
                    // Backward compatibility com o filesystem antigo se ocorrer
                    btnComprovante = `<a href="/uploads/${f.anexoFilename}" target="_blank" title="Ver Conta PDF" style="text-decoration:none; font-size:16px;">📄</a>`;
                }

                return `<tr>
                            <td>${dataCriacao}</td>
                            <td>${f.fornecedor}</td>
                            <td>${fmtMoney(f.valor)}</td>
                            <td>${fmtNum(f.kwh || 0)}</td>
                            <td>${btnComprovante}</td>
                            <td>
                                <button onclick="deleteFatura(${f.id})" title="Excluir Fatura" style="background:none; border:none; cursor:pointer; font-size:16px; opacity:0.8; transition:0.2s;">🗑️</button>
                            </td>
                        </tr>`;
            }).join('');

            if (faturas.length === 0) {
                tbody.innerHTML = '<tr><td colspan="6" style="text-align:center; padding: 20px; color:#8892a4;">Nenhuma fatura registrada neste mês. Adicione a primeira!</td></tr>';
            }

            document.getElementById('faturasValorTotalKPI').textContent = fmtMoney(totalVal);
            document.getElementById('faturasKwhTotalKPI').textContent = fmtNum(totalKwh);

        } else {
            showToast('Erro ao carregar faturas.');
        }
    } catch (err) {
        console.error(err);
        showToast('Erro de conexão ao buscar faturas.');
    }
}

async function deleteFatura(faturaId) {
    if (!confirm('Tem certeza que deseja excluir esta fatura? O valor será subtraído do mês correspondente.')) return;

    try {
        const res = await fetch('/api/energia/faturas/delete', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ fatura_id: faturaId })
        });
        const result = await res.json();

        if (result.status === 'success') {
            showToast('Fatura excluída com sucesso!');
            await loadFaturas();
        } else {
            showToast('Erro ao excluir fatura: ' + (result.message || ''));
        }
    } catch (err) {
        console.error(err);
        showToast('Erro de rede ao excluir fatura.');
    }
}

// Event listeners de 'btn-back-energia' e 'btn-add-fatura' foram movidos para bindEvents()


// ============ METAS (PLANEJAMENTO) ============
let currentMetasCategory = null;
let currentMetasYear = null;

function openMetasModal(category) {
    currentMetasCategory = category;
    currentMetasYear = category === 'energia' ? getSelectedYear('energiaPageYear') : getSelectedYear('aguaPageYear');

    document.getElementById('metasAnoSpan').textContent = currentMetasYear;

    // Build 12 inputs
    const grid = document.getElementById('metasGrid');
    let html = '';

    // Find existing metas for this year/category
    const existing = DASHBOARD_DATA.metas && DASHBOARD_DATA.metas[category]
        ? DASHBOARD_DATA.metas[category].filter(m => m.ano === currentMetasYear) : [];

    MONTH_NAMES.forEach((mes, idx) => {
        const meta = existing.find(m => m.mesIdx === idx);
        const val = meta ? meta.valor : '';
        const step = category === 'energia' ? '1' : '0.1'; // energia = kwh, agua = m3
        html += `
            <div class="form-group">
                <label>${mes}</label>
                <input type="number" step="${step}" id="meta-mes-${idx}" value="${val}" placeholder="0">
            </div>
        `;
    });

    grid.innerHTML = html;
    document.getElementById('metasOverlay').classList.add('active');
}

function closeMetasModal() {
    document.getElementById('metasOverlay').classList.remove('active');
    currentMetasCategory = null;
    currentMetasYear = null;
}

async function submitMetas(e) {
    e.preventDefault();

    const meses = [];
    for (let i = 0; i < 12; i++) {
        const val = document.getElementById(`meta-mes-${i}`).value;
        meses.push(val ? parseFloat(val) : 0);
    }

    try {
        const res = await fetch('/api/metas', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                categoria: currentMetasCategory,
                ano: currentMetasYear,
                meses: meses
            })
        });
        const result = await res.json();

        if (result.status === 'success') {
            closeMetasModal();
            showToast('Metas salvas com sucesso!');
            await loadDashboardData();
        } else {
            console.error(result);
            showToast('Erro ao salvar metas no banco de dados.');
        }
    } catch (err) {
        console.error(err);
        showToast('Erro de conexão ao salvar metas.');
    }
}

async function editMeta(category, year, mesIdx) {
    const unit = category === 'energia' ? 'kWh' : 'm³';
    const mesNome = MONTH_NAMES[mesIdx];
    // Busca valor atual
    let valorAtual = '';
    if (DASHBOARD_DATA.metas && DASHBOARD_DATA.metas[category]) {
        const meta = DASHBOARD_DATA.metas[category].find(m => m.ano === year && m.mesIdx === mesIdx);
        if (meta) valorAtual = meta.valor;
    }
    const novoValor = prompt(`Editar meta de ${mesNome}/${year} (${unit}):\nValor atual: ${valorAtual}`, valorAtual);
    if (novoValor === null) return; // cancelou

    const val = parseFloat(novoValor) || 0;
    try {
        const meses = Array(12).fill(null);
        // Preenche com metas existentes
        if (DASHBOARD_DATA.metas && DASHBOARD_DATA.metas[category]) {
            DASHBOARD_DATA.metas[category].filter(m => m.ano === year).forEach(m => {
                meses[m.mesIdx] = m.valor;
            });
        }
        meses[mesIdx] = val;
        // Envia somente os que têm valor, preenche null com 0 para a API
        const mesesApi = meses.map(v => v !== null ? v : 0);

        const res = await fetch('/api/metas', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ categoria: category, ano: year, meses: mesesApi })
        });
        const result = await res.json();
        if (result.status === 'success') {
            showToast(`Meta de ${mesNome} atualizada com sucesso!`);
            await loadDashboardData();
        } else {
            showToast('Erro ao atualizar meta.');
        }
    } catch (err) {
        console.error(err);
        showToast('Erro de conexão ao editar meta.');
    }
}

async function deleteMeta(category, year, mesIdx) {
    const mesNome = MONTH_NAMES[mesIdx];
    if (!confirm(`Tem certeza que deseja excluir a meta de ${mesNome}/${year}?`)) return;

    try {
        const res = await fetch('/api/metas/delete', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ categoria: category, ano: year, mesIdx: mesIdx })
        });
        const result = await res.json();
        if (result.status === 'success') {
            showToast(`Meta de ${mesNome} excluída com sucesso!`);
            await loadDashboardData();
        } else {
            showToast('Erro ao excluir meta.');
        }
    } catch (err) {
        console.error(err);
        showToast('Erro de conexão ao excluir meta.');
    }
}

/**
 * Export table data to CSV
 */
function exportTableToCSV(tableId, filename) {
    const table = document.getElementById(tableId);
    if (!table) return;

    let csv = [];
    const rows = table.querySelectorAll("tr");

    for (let i = 0; i < rows.length; i++) {
        let row = [], cols = rows[i].querySelectorAll("td, th");
        // Skip last column if it's the "Ações" (delete button) column
        const loopLen = i === 0 ? cols.length - 1 : cols.length - 1;

        for (let j = 0; j < loopLen; j++) {
            let data = cols[j].innerText.replace(/(\r\n|\n|\r)/gm, "").replace(/"/g, '""');
            row.push('"' + data + '"');
        }
        csv.push(row.join(";"));
    }

    const csvFile = new Blob(["\ufeff" + csv.join("\n")], { type: "text/csv;charset=utf-8;" });
    const downloadLink = document.createElement("a");
    downloadLink.download = filename + ".csv";
    downloadLink.href = window.URL.createObjectURL(csvFile);
    downloadLink.style.display = "none";
    document.body.appendChild(downloadLink);
    downloadLink.click();
    document.body.removeChild(downloadLink);

    showToast("💾 Exportação concluída!");
}

/**
 * Sort table by column
 */
function sortTable(tableId, colIndex, isNumeric) {
    const table = document.getElementById(tableId);
    let tbody = table.querySelector("tbody");
    let rows = Array.from(tbody.querySelectorAll("tr"));

    // Toggle sort direction
    let dir = table.getAttribute("data-sort-dir") === "asc" ? "desc" : "asc";
    table.setAttribute("data-sort-dir", dir);

    rows.sort((a, b) => {
        let valA = a.querySelectorAll("td")[colIndex].innerText.replace(/R\$\s*/g, '').replace(/\./g, '').replace(',', '.').trim();
        let valB = b.querySelectorAll("td")[colIndex].innerText.replace(/R\$\s*/g, '').replace(/\./g, '').replace(',', '.').trim();

        if (isNumeric) {
            valA = parseFloat(valA) || 0;
            valB = parseFloat(valB) || 0;
            return dir === "asc" ? valA - valB : valB - valA;
        } else {
            return dir === "asc" ? valA.localeCompare(valB) : valB.localeCompare(valA);
        }
    });

    // Re-append rows
    rows.forEach(row => tbody.appendChild(row));

    // Update headers visual - only target the data header row (last tr in thead), not the search row
    let headerRow = table.querySelector("thead tr:last-child");
    let headers = headerRow.querySelectorAll("th");
    headers.forEach(th => th.innerHTML = th.innerHTML.replace(/ ⬆️| ⬇️/g, ''));
    if (dir === "asc") headers[colIndex].innerHTML += " ⬆️";
    else headers[colIndex].innerHTML += " ⬇️";
}

// ============ MONEY INPUT MASK ============
function formatMoneyInput(e) {
    let value = e.target.value;
    // Remove tudo que não é dígito ou vírgula
    value = value.replace(/[^\d]/g, '');
    if (!value) { e.target.value = ''; return; }
    // Converte para centavos
    let num = parseInt(value, 10);
    let formatted = (num / 100).toFixed(2);
    // Formata com ponto para milhares e vírgula para decimais
    let parts = formatted.split('.');
    parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, '.');
    e.target.value = parts[0] + ',' + parts[1];
}
