import pymongo
import zipfile
import os
import re
from datetime import datetime

# ===================== CONFIG =====================
MONGO_URI = "mongodb+srv://usama62482:usama123@cluster0.rw0ob.mongodb.net/test?appName=Cluster0"
OUTPUT_ZIP = "novels.zip"
# ==================================================

client = pymongo.MongoClient(MONGO_URI)
db = client["test"]
collection = db["bookthreads"]

novels = list(collection.find({}))
print(f"Found {len(novels)} novels")

with zipfile.ZipFile(OUTPUT_ZIP, "w", zipfile.ZIP_DEFLATED) as zipf:
    for novel in novels:
        title = novel.get("title", "Untitled").strip()
        safe_title = re.sub(r'[\\/*?:"<>|]', "", title)

        content = f"""Title: {title}
Author: {novel.get('author', 'Unknown')}
Genres: {', '.join(novel.get('genres', []))}
Synopsis: {novel.get('synopsis', '')}

==============================
CHAPTERS
==============================

"""
        chapters = novel.get("chapters", [])
        for i, chapter in enumerate(chapters):
            chapter_title = chapter.get("title", f"Chapter {i+1}")
            chapter_content = chapter.get("content", "")
            content += f"\n--- {chapter_title} ---\n{chapter_content}\n"

        filename = f"{safe_title}.txt"
        zipf.writestr(filename, content)
        print(f"Added: {filename}")

print(f"\nDone! Zip saved as: {OUTPUT_ZIP}")