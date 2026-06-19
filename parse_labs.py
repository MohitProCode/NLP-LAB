import os, json, re

PYTHON_FILES_DIR = r"d:\2025-Projects\NLP Lab\Python files"
OUTPUT_JSON = r"d:\2025-Projects\NLP Lab\frontend\src\data\labs.json"

TOPICS = {
    "Tokenization": {
        "slug": "tokenization",
        "color": "blue",
        "files": ["01_nlp.py", "02_nltk.py"]
    },
    "Stopwords": {
        "slug": "stopwords",
        "color": "green",
        "files": ["03_stopwords.py", "04_nltk.py"]
    },
    "Stemming": {
        "slug": "stemming",
        "color": "yellow",
        "files": ["05_stemming.py", "06_stemming.py"]
    },
    "Lemmatization": {
        "slug": "lemmatization",
        "color": "purple",
        "files": ["07_lemma.py", "08_lemma_pos.py"]
    },
    "N-Grams": {
        "slug": "ngrams",
        "color": "orange",
        "files": ["09_ngrams.py", "10_bigrams.py"]
    },
    "POS Tagging": {
        "slug": "pos-tagging",
        "color": "pink",
        "files": ["11_posTagging.py", "12_posSentenceAnalzye.py"]
    },
    "Named Entity Recognition": {
        "slug": "ner",
        "color": "red",
        "files": ["13_NER.py"]
    },
    "Bag of Words": {
        "slug": "bow",
        "color": "teal",
        "files": ["14_bow.py", "15_bowApp.py"]
    },
    "TF-IDF": {
        "slug": "tfidf",
        "color": "indigo",
        "files": ["16_tfidf.py", "17_tfifd.py"]
    },
    "Cosine Similarity": {
        "slug": "cosine",
        "color": "cyan",
        "files": ["18_cosine.py"]
    },
    "Word2Vec": {
        "slug": "word2vec",
        "color": "emerald",
        "files": ["19_word2vec.py", "20_WORD2VECgRAPHICAL.py"]
    },
    "GloVe": {
        "slug": "glove",
        "color": "violet",
        "files": ["21_glove.py", "21_gloveGraphical.py"]
    },
    "Word Sense Disambiguation": {
        "slug": "wsd",
        "color": "amber",
        "files": ["22_wbdLesk.py", "23_wsd.py"]
    },
    "Sentiment Analysis": {
        "slug": "sentiment",
        "color": "rose",
        "files": ["24_sentiment.py", "25_sentiVeda.py", "26_sentiAspect.py"]
    },
    "Text Classification": {
        "slug": "text-classification",
        "color": "lime",
        "files": ["27_textClassification.py", "28_textClassificationLex.py"]
    },
    "Application": {
        "slug": "application",
        "color": "sky",
        "files": ["application.py"]
    },
}

def extract_description(code):
    # First line comment
    first = code.strip().splitlines()[0] if code.strip() else ""
    if first.startswith("#"):
        return first.lstrip("#").strip()
    return ""

def extract_imports(code):
    return [l.strip() for l in code.splitlines() if l.strip().startswith("import") or l.strip().startswith("from")]

def extract_functions(code):
    return re.findall(r"^def (\w+)\(", code, re.MULTILINE)

def parse_file(filepath):
    with open(filepath, encoding="utf-8") as f:
        code = f.read()
    return {
        "filename": os.path.basename(filepath),
        "description": extract_description(code),
        "imports": extract_imports(code),
        "functions": extract_functions(code),
        "code": code.replace("\r\n", "\n"),
    }

def build():
    result = []
    for topic, meta in TOPICS.items():
        labs = []
        for fname in meta["files"]:
            fpath = os.path.join(PYTHON_FILES_DIR, fname)
            if os.path.exists(fpath):
                labs.append(parse_file(fpath))
            else:
                print(f"  MISSING: {fname}")
        result.append({
            "topic": topic,
            "slug": meta["slug"],
            "color": meta["color"],
            "labs": labs
        })
    os.makedirs(os.path.dirname(OUTPUT_JSON), exist_ok=True)
    with open(OUTPUT_JSON, "w", encoding="utf-8") as f:
        json.dump(result, f, indent=2, ensure_ascii=False)
    print(f"\nDone! Written to {OUTPUT_JSON}")
    total = sum(len(t["labs"]) for t in result)
    print(f"Topics: {len(result)} | Labs: {total}")

if __name__ == "__main__":
    build()
