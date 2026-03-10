import re
import sys
import PyPDF2

def test_energia_pdf(pdf_path):
    text = ""
    try:
        with open(pdf_path, 'rb') as file:
            reader = PyPDF2.PdfReader(file)
            for page in reader.pages:
                text += page.extract_text() + "\n"
    except Exception as e:
        print(f"Erro ao ler PDF: {e}")
        sys.exit(1)

    # 1. Valor da Fatura
    # Buscando formato: DEZ/2025 09/01/2026 R$22.423,8630/11/2025 31/12/2025 31 31/01/2026
    # O PyPDF2 grudou o R$22.423,86 com a data 30/11/2025: R$22.423,8630/11/2025
    valor = 0.0
    mes_str_raw = ""
    ano_int_raw = 0
    dias = 30
    
    # Vamos caçar essa super linha no cabeçalho
    # ex: DEZ/2025 09/01/2026 R$22.423,8630/11/2025 31/12/2025 31
    match_header = re.search(r"([A-Z]{3})/(\d{4})\s+\d{2}/\d{2}/\d{4}\s+R\$([\d.]+,\d{2})\d{2}/\d{2}/\d{4}\s+\d{2}/\d{2}/\d{4}\s+(\d{1,2})", text, re.IGNORECASE)
    if match_header:
        mes_str_raw = match_header.group(1).upper()
        ano_int_raw = int(match_header.group(2))
        v_str = match_header.group(3).replace('.', '').replace(',', '.')
        valor = float(v_str)
        dias = int(match_header.group(4))
    else:
        # Fallback para o valor no final da pagina "33050816000189 22.423,86"
        match_valor = re.search(r"R\$([\d.]+,\d{2})", text)
        if match_valor: valor = float(match_valor.group(1).replace('.', '').replace(',', '.'))
        elif re.search(r"(\d{1,3}(?:\.\d{3})*,\d{2})\n$", text):
            valor = float(re.search(r"(\d{1,3}(?:\.\d{3})*,\d{2})\n$", text).group(1).replace('.', '').replace(',', '.'))

    # Definir mês validado
    mes = "Janeiro"
    map_meses = { 'JAN': 'Janeiro', 'FEV': 'Fevereiro', 'MAR': 'Março', 'ABR': 'Abril', 'MAI': 'Maio', 'JUN': 'Junho', 'JUL': 'Julho', 'AGO': 'Agosto', 'SET': 'Setembro', 'OUT': 'Outubro', 'NOV': 'Novembro', 'DEZ': 'Dezembro' }
    if mes_str_raw in map_meses:
        mes = map_meses[mes_str_raw]
    ano = ano_int_raw if ano_int_raw > 0 else 2026

    # 2. Consumo Total kWh
    # Sendo A4 Verde, tem "Encargo-Kwh Ponta" e "Encargo-Kwh Fora Ponta"
    consumo_kwh = 0
    
    # Buscar linhas: Comp. Encargo-Kwh Fora Ponta 323.128 327.315 8,3998 35.170
    match_fora_ponta = re.search(r"Comp\.?\s*Encargo-Kwh\s+Fora\s+Ponta\s+[\d.]+\s+[\d.]+\s+[\d,]+\s+([\d.]+)", text, re.IGNORECASE)
    match_ponta = re.search(r"Comp\.?\s*Encargo-Kwh\s+Ponta\s+[\d.]+\s+[\d.]+\s+[\d,]+\s+([\d.]+)", text, re.IGNORECASE)
    
    if match_fora_ponta:
        c_fora = int(match_fora_ponta.group(1).replace('.', ''))
        consumo_kwh += c_fora
    if match_ponta:
        c_ponta = int(match_ponta.group(1).replace('.', ''))
        consumo_kwh += c_ponta
        
    # Se não achar por Ponta/ForaPonta, tenta fallbacks usuais da Light (Grupo B)
    if consumo_kwh == 0:
        match_consumo_normal = re.search(r"Consumo\s+kWh\s+(\d+)", text, re.IGNORECASE)
        if match_consumo_normal:
            consumo_kwh = int(match_consumo_normal.group(1))

    # Fallback dias se falhou
    if dias == 30 and not match_header:
        match_dias2 = re.search(r"N[º°]?\s+DE\s+DIAS\s+(\d+)", text, re.IGNORECASE)
        if match_dias2: dias = int(match_dias2.group(1))

    rs_kwh = valor / consumo_kwh if consumo_kwh > 0 else 0

    print("=== Resultado OCR Energia ===")
    print(f"Mês/Ano........: {mes}/{ano}")
    print(f"Consumo (kWh)..: {consumo_kwh}")
    print(f"Valor (R$).....: {valor:.2f}")
    print(f"Dias...........: {dias}")
    print(f"R$/kWh.........: {rs_kwh:.2f}")

test_energia_pdf('jan 2026.pdf')
