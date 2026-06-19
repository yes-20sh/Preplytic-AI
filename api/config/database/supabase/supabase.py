import os
from dotenv import load_dotenv
from sqlalchemy.ext.asyncio import create_async_engine, AsyncSession
from sqlalchemy.orm import sessionmaker

load_dotenv()

# Get the Supabase URL from the environment, replacing postgresql:// with postgresql+asyncpg:// if needed
SUPABASE_URL = os.getenv("SUPABASE_URL")
if SUPABASE_URL and SUPABASE_URL.startswith("postgresql://"):
    SUPABASE_URL = SUPABASE_URL.replace("postgresql://", "postgresql+asyncpg://", 1)

if not SUPABASE_URL:
    raise ValueError("SUPABASE_URL is not set in .env")

# Create Async Engine
engine = create_async_engine(SUPABASE_URL, echo=True)

# Create Async Session Factory
async_session = sessionmaker(
    engine, class_=AsyncSession, expire_on_commit=False
)

async def get_session() -> AsyncSession:
    async with async_session() as session:
        yield session
