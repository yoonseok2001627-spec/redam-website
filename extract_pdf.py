import PyPDF2
import json

def extract_pdf_text(pdf_path):
    text_content = []
    
    with open(pdf_path, 'rb') as file:
        pdf_reader = PyPDF2.PdfReader(file)
        num_pages = len(pdf_reader.pages)
        
        print(f"Total pages: {num_pages}")
        
        for page_num in range(num_pages):
            page = pdf_reader.pages[page_num]
            text = page.extract_text()
            text_content.append({
                'page': page_num + 1,
                'text': text
            })
    
    return text_content

if __name__ == "__main__":
    pdf_path = "INR_리담_루틴회복브랜드_업데이트(논문 결과포함).pdf"
    
    try:
        content = extract_pdf_text(pdf_path)
        
        # Save to JSON
        with open('pdf_content.json', 'w', encoding='utf-8') as f:
            json.dump(content, f, ensure_ascii=False, indent=2)
        
        # Also save as text file
        with open('pdf_content.txt', 'w', encoding='utf-8') as f:
            for page_data in content:
                f.write(f"\n{'='*80}\n")
                f.write(f"Page {page_data['page']}\n")
                f.write(f"{'='*80}\n")
                f.write(page_data['text'])
                f.write("\n")
        
        print("PDF content extracted successfully!")
        print(f"Saved to pdf_content.json and pdf_content.txt")
        
    except Exception as e:
        print(f"Error: {e}")
