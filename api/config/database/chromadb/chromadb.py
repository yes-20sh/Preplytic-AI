import os
import chromadb
from dotenv import load_dotenv

load_dotenv()

def get_chroma_client() -> chromadb.CloudClient:
    api_key = os.getenv("CHROMADB_API_KEY")
    tenant = os.getenv("CHROMADB_TENANT")
    database = os.getenv("CHROMADB_DATABASE")
    
    if not api_key or not tenant or not database:
        raise ValueError("ChromaDB credentials are not fully set in .env")
        
    client = chromadb.CloudClient(
        api_key=api_key,
        tenant=tenant,
        database=database
    )
    return client

# Optional singleton instance if preferred
chroma_client = get_chroma_client()
