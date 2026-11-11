import os
from dotenv import load_dotenv
from langchain_openai import OpenAIEmbeddings
from langchain_community.vectorstores import Chroma
from langchain_community.document_loaders import DirectoryLoader, TextLoader
from langchain_text_splitters import RecursiveCharacterTextSplitter

# Load API key from .env file
load_dotenv(r'C:\projects\GitHub\takeoff-reader-ai-private\app\engine\.env')

# 1. Load all MDs
print("Loading documents...")
loader = DirectoryLoader(
    r'C:\projects\GitHub\The_Cure_They_Hid\v2.0\Knowleage',
    glob="**/*.md",
    loader_cls=TextLoader,
    loader_kwargs={'encoding': 'utf-8'}
)
documents = loader.load()
print(f"[OK] Loaded {len(documents)} documents")

# 2. Chunk into searchable pieces
print("Chunking documents...")
splitter = RecursiveCharacterTextSplitter(
    chunk_size=1000,
    chunk_overlap=200,
    separators=["\n## ", "\n### ", "\n\n", "\n", " "]
)
chunks = splitter.split_documents(documents)
print(f"[OK] Split into {len(chunks)} chunks")

# 3. Embed and store
print("Embedding and storing in ChromaDB...")
embeddings = OpenAIEmbeddings(model="text-embedding-3-small")
vectorstore = Chroma.from_documents(
    documents=chunks,
    embedding=embeddings,
    persist_directory=r'C:\projects\GitHub\The_Cure_They_Hid\v2.0\chroma_db'
)
print(f"[OK] Embedded and stored in ChromaDB")

# 4. Test search
print("\nTesting search...")
results = vectorstore.similarity_search("What does Lustig say about fructose and liver?", k=3)
for i, doc in enumerate(results):
    source = doc.metadata.get('source', 'unknown')
    print(f"\n--- Result {i+1} ---")
    print(f"Source: {source}")
    print(f"Content: {doc.page_content[:200]}...")

print("\n[SUCCESS] Vectorization complete!")
