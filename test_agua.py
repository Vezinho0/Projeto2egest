import re
import sys
import PyPDF2

def test_agua_pdf(pdf_path):
    text = ""
    try:
        with open(pdf_path, 'rb') as file:
            reader = PyPDF2.PdfReader(file)
            for page in reader.pages:
                text += page.extract_text() + "\n"
    except Exception as e:
        print(f"Erro ao ler PDF: {e}")
        sys.exit(1)

    print("=== INÍCIO DO TEXTO DO PDF ===")
    print(text[:500])
    print("\n==============================\n")

    # Mês / Ano
    mes = "Janeiro"
    ano = 2026
    match_ref = re.search(r"REFERÊNCIA\s+([A-Z][a-z]{2})/(\d{4})", text, re.IGNORECASE) or \
                re.search(r"([A-Z][a-z]{2})/(\d{4})", text, re.IGNORECASE) or \
                re.search(r"([A-Za-zç]{3})/(\d{4})", text, re.IGNORECASE)
    if match_ref:
        mes_str = match_ref.group(1).upper()
        map_meses = { 'JAN': 'Janeiro', 'FEV': 'Fevereiro', 'MAR': 'Março', 'ABR': 'Abril', 'MAI': 'Maio', 'JUN': 'Junho', 'JUL': 'Julho', 'AGO': 'Agosto', 'SET': 'Setembro', 'OUT': 'Outubro', 'NOV': 'Novembro', 'DEZ': 'Dezembro' }
        if mes_str in map_meses:
            mes = map_meses[mes_str]
        ano = int(match_ref.group(2))

    # Consumo m3
    consumo_m3 = 0
    # O user disse "CONSUMO FATURADO 210", no texto real extraído pelo PyPDF2 está:
    # "0 210 23/01/2026 20/02/202623/03/2026LEITURA NORMAL\n0 210 213 28\n"
    # Vamos buscar um padrao: 0 <consumo> <outro_num> <dias>
    # ou "0 \d+ \d+ \d+" -> "0 (\d+) \d+ (\d+)"
    match_consumo_linha = re.search(r"0\s+(\d+)\s+\d+\s+(\d+)", text, re.IGNORECASE)
    if match_consumo_linha:
        consumo_m3 = int(match_consumo_linha.group(1))

    # Valor (R$)
    valor = 0.0
    # O user disse "TOTAL (R$) 19.634,80", no texto real extraído pelo PyPDF2 está:
    # "26/02/2026 19.634,80\nICMS"
    # Ou "TOTAL A PAGAR (R$)"
    # Vamos focar no formato de grana: \d{1,3}(?:\.\d{3})*,\d{2} que seja bem alto,
    # Ou logo antes da palavra ICMS:
    match_valor = re.search(r"(\d{1,3}(?:\.\d{3})*,\d{2})\s*\nICMS", text) or \
                  re.search(r"TOTAL\s*A\s*PAGAR.*?(\d{1,3}(?:\.\d{3})*,\d{2})", text, re.IGNORECASE) or \
                  re.search(r"TOTAL\s*\(R\$\).*?(\d{1,3}(?:\.\d{3})*,\d{2})", text, re.IGNORECASE)
    
    # Vamos procurar os R$ 19.634,80 explicitamente na quebra antes de ICMS
    if match_valor:
        v_str = match_valor.group(1).replace('.', '').replace(',', '.')
        valor = float(v_str)

    # Dias
    dias = 30
    if match_consumo_linha:
        dias = int(match_consumo_linha.group(2))

    m3_dia = consumo_m3 / dias if consumo_m3 > 0 and dias > 0 else 0
    rs_por_m3 = valor / consumo_m3 if consumo_m3 > 0 else 0

    print(f"Mês/Ano........: {mes}/{ano}")
    print(f"Consumo (m³)...: {consumo_m3}")
    print(f"Valor (R$).....: {valor:.2f}")
    print(f"Dias...........: {dias}")
    print(f"m³/dia.........: {m3_dia:.2f}")
    print(f"R$/m³..........: {rs_por_m3:.2f}")

test_agua_pdf('agua fev.pdf')
