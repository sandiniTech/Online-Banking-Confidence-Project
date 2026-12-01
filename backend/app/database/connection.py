from sqlalchemy import create_engine

from app.core.config import settings


DATABASE_URL = (
    f"mysql+mysqlconnector://{settings.DB_USER}:{settings.DB_PASSWORD}"
    f"@{settings.DB_HOST}:{settings.DB_PORT}/{settings.DB_NAME}"
)

engine = create_engine(
    DATABASE_URL,
    pool_pre_ping=True,
)

print("DATABASE CONNECTED TO:", engine.url.database)
print("DATABASE SERVER:", engine.url.host)