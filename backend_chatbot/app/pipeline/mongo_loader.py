"""MongoDB data loading utilities."""

from __future__ import annotations

from pymongo import MongoClient

from app.core.config import get_settings


def load_novels_from_mongo(limit: int | None = None) -> list[dict]:
    """Fetch novel records from MongoDB.

    We return plain dictionaries so downstream steps can decide
    how to transform and chunk the text.
    """
    settings = get_settings()
    client = MongoClient(settings.mongo.uri)
    db = client[settings.mongo.db_name]
    collection = db[settings.mongo.collection_name]
    cursor = collection.find({})
    if limit:
        cursor = cursor.limit(limit)
    items = [dict(item, _source_collection=settings.mongo.collection_name) for item in cursor]

    if settings.mongo.include_approved_submissions:
        sub_collection = db[settings.mongo.submissions_collection_name]
        approved_submissions = sub_collection.find({"status": "Approved"})
        for submission in approved_submissions:
            items.append(
                dict(
                    submission,
                    _source_collection=settings.mongo.submissions_collection_name,
                )
            )

    client.close()
    return items
