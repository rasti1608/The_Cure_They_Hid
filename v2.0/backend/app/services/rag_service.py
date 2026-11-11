"""
RAG (Retrieval Augmented Generation) Service using ChromaDB.
"""
import os
import re
from pathlib import Path
from typing import List, Tuple, Optional, Dict
import logging

from langchain_openai import OpenAIEmbeddings
from langchain_chroma import Chroma

from app.config import get_settings

logger = logging.getLogger(__name__)

# Knowledge base path (relative to backend folder)
KNOWLEDGE_BASE_PATH = Path(__file__).parent.parent.parent.parent / "Knowleage"

# Doctor name patterns for filtering - maps aliases to folder/file patterns
DOCTOR_PATTERNS = {
    "lustig": {
        "aliases": ["lustig", "robert lustig", "dr. lustig", "dr lustig"],
        "path_patterns": ["Robert_Lustig", "RL_", "Lustig"],
    },
    "bikman": {
        "aliases": ["bikman", "ben bikman", "dr. bikman", "dr bikman"],
        "path_patterns": ["Ben_Bikman", "BB_", "Bikman"],
    },
    "means": {
        "aliases": ["means", "casey means", "dr. means", "dr means", "calley means"],
        "path_patterns": ["Casey_Calley_Means", "CMf_", "CM_", "Means"],
    },
    "hyman": {
        "aliases": ["hyman", "mark hyman", "dr. hyman", "dr hyman"],
        "path_patterns": ["Mark_Hyman", "MH_", "Hyman"],
    },
    "seyfried": {
        "aliases": ["seyfried", "thomas seyfried", "dr. seyfried", "dr seyfried"],
        "path_patterns": ["Thomas_Seyfried", "TS_", "Seyfried"],
    },
}


class RAGService:
    """Service for retrieving relevant documents from ChromaDB."""

    def __init__(self):
        self.settings = get_settings()
        self.vectorstore: Optional[Chroma] = None
        self._initialized = False
        self._youtube_url_cache: Dict[str, Optional[str]] = {}

    def _detect_doctor_in_query(self, query: str) -> Optional[str]:
        """
        Detect if a specific doctor is mentioned in the query.
        Returns the doctor key if found, None otherwise.
        """
        query_lower = query.lower()
        for doctor_key, info in DOCTOR_PATTERNS.items():
            for alias in info["aliases"]:
                if alias in query_lower:
                    logger.info(f"[Doctor Filter] Detected '{doctor_key}' in query")
                    return doctor_key
        return None

    def _source_matches_doctor(self, source_path: str, doctor_key: str) -> bool:
        """Check if a source path matches the specified doctor."""
        if doctor_key not in DOCTOR_PATTERNS:
            return False
        patterns = DOCTOR_PATTERNS[doctor_key]["path_patterns"]
        source_upper = source_path.upper()
        for pattern in patterns:
            if pattern.upper() in source_upper:
                return True
        return False

    def _extract_youtube_url(self, source_path: str) -> Optional[str]:
        """
        Extract YouTube URL from source file metadata.

        Looks for patterns:
        - Table format: | **YouTube URL** | https://youtu.be/VIDEO_ID |
        - Inline format: **YouTube:** https://youtu.be/VIDEO_ID
        """
        # Check cache first
        if source_path in self._youtube_url_cache:
            cached = self._youtube_url_cache[source_path]
            logger.info(f"[YouTube URL] Cache hit: {Path(source_path).name} -> {cached}")
            return cached

        youtube_url = None

        try:
            # Try to find the source file in knowledge base
            source_file = Path(source_path)
            logger.info(f"[YouTube URL] Extracting from: {source_file.name}")

            # If it's an absolute path, use it directly
            if source_file.exists():
                file_path = source_file
            else:
                # Try to find it in the knowledge base
                # The source might be stored as relative or partial path
                possible_paths = list(KNOWLEDGE_BASE_PATH.rglob(source_file.name))
                if possible_paths:
                    file_path = possible_paths[0]
                else:
                    # Try matching by stem (filename without extension)
                    possible_paths = list(KNOWLEDGE_BASE_PATH.rglob(f"{source_file.stem}.md"))
                    if possible_paths:
                        file_path = possible_paths[0]
                    else:
                        logger.info(f"[YouTube URL] Source file not found: {source_path}")
                        self._youtube_url_cache[source_path] = None
                        return None

            logger.info(f"[YouTube URL] Reading file: {file_path.name}")

            # Read first 50 lines to find YouTube URL in metadata
            with open(file_path, 'r', encoding='utf-8') as f:
                for i, line in enumerate(f):
                    if i >= 50:
                        break

                    # Pattern 1: Table format - | **YouTube URL** | https://... |
                    match = re.search(r'\*\*YouTube\s*URL\*\*\s*\|\s*(https?://[^\s|]+)', line)
                    if match:
                        youtube_url = match.group(1).strip()
                        logger.info(f"[YouTube URL] FOUND (table): {youtube_url}")
                        break

                    # Pattern 2: Inline format - **YouTube:** https://...
                    match = re.search(r'\*\*YouTube:\*\*\s*(https?://[^\s]+)', line)
                    if match:
                        youtube_url = match.group(1).strip()
                        logger.info(f"[YouTube URL] FOUND (inline): {youtube_url}")
                        break

            if not youtube_url:
                logger.info(f"[YouTube URL] No URL found in: {file_path.name}")

            self._youtube_url_cache[source_path] = youtube_url
            return youtube_url

        except Exception as e:
            logger.warning(f"[YouTube URL] Error extracting from {source_path}: {e}")
            self._youtube_url_cache[source_path] = None
            return None

    def initialize(self) -> bool:
        """Initialize the ChromaDB connection."""
        if self._initialized:
            return True

        try:
            chroma_path = self.settings.chroma_db_path
            logger.info(f"Loading ChromaDB from: {chroma_path}")

            if not os.path.exists(chroma_path):
                logger.error(f"ChromaDB path does not exist: {chroma_path}")
                return False

            # Initialize embeddings
            embeddings = OpenAIEmbeddings(
                model=self.settings.embedding_model,
                openai_api_key=self.settings.openai_api_key
            )

            # Load existing ChromaDB
            self.vectorstore = Chroma(
                persist_directory=chroma_path,
                embedding_function=embeddings
            )

            # Verify we have documents
            collection = self.vectorstore._collection
            doc_count = collection.count()
            logger.info(f"ChromaDB loaded with {doc_count} documents")

            self._initialized = True
            return True

        except Exception as e:
            logger.error(f"Failed to initialize ChromaDB: {e}")
            return False

    def get_document_count(self) -> int:
        """Get the number of documents in the vector store."""
        if not self._initialized or not self.vectorstore:
            return 0
        try:
            return self.vectorstore._collection.count()
        except Exception:
            return 0

    def search(
        self,
        query: str,
        k: int = 5
    ) -> List[Tuple[str, str, str, Optional[str], float]]:
        """
        Search for relevant documents with doctor-aware filtering.

        If a specific doctor is mentioned in the query, results from that
        doctor's content are prioritized.

        Args:
            query: Search query
            k: Number of results to return

        Returns:
            List of tuples: (content, formatted_source, raw_source_path, youtube_url, score)
        """
        if not self._initialized:
            if not self.initialize():
                logger.error("RAG service not initialized")
                return []

        try:
            # Check if query mentions a specific doctor
            target_doctor = self._detect_doctor_in_query(query)

            # If doctor specified, fetch more results for filtering
            fetch_k = k * 4 if target_doctor else k

            # Search with scores
            results = self.vectorstore.similarity_search_with_score(query, k=fetch_k)

            logger.info(f"[Search] Query: '{query[:50]}...' returned {len(results)} results")
            if target_doctor:
                logger.info(f"[Search] Filtering for doctor: {target_doctor}")
            logger.info("[Search] " + "="*60)

            # Process all results
            all_documents = []
            for doc, score in results:
                content = doc.page_content
                raw_source = doc.metadata.get("source", "Unknown")
                formatted_source = self._format_source(raw_source)
                youtube_url = self._extract_youtube_url(raw_source)

                # Check if this result matches target doctor
                matches_doctor = self._source_matches_doctor(raw_source, target_doctor) if target_doctor else False

                all_documents.append({
                    "content": content,
                    "formatted_source": formatted_source,
                    "raw_source": raw_source,
                    "youtube_url": youtube_url,
                    "score": float(score),
                    "matches_doctor": matches_doctor
                })

            # If doctor filtering is active, re-rank results
            if target_doctor:
                # Separate matching and non-matching
                matching = [d for d in all_documents if d["matches_doctor"]]
                non_matching = [d for d in all_documents if not d["matches_doctor"]]

                logger.info(f"[Search] Doctor filter: {len(matching)} matching, {len(non_matching)} other")

                # Prioritize matching results, then fill with others
                reranked = matching + non_matching
                all_documents = reranked[:k]
            else:
                all_documents = all_documents[:k]

            # Log final results
            documents = []
            for i, doc in enumerate(all_documents):
                source_file = Path(doc["raw_source"]).name if doc["raw_source"] else "Unknown"
                content_preview = doc["content"][:80].replace('\n', ' ')
                match_indicator = "[MATCH]" if doc.get("matches_doctor") else ""

                logger.info(f"[Search] #{i+1} Score: {doc['score']:.4f} {match_indicator} | {source_file}")
                logger.info(f"[Search]     YouTube: {doc['youtube_url']}")
                logger.info(f"[Search]     Preview: {content_preview}...")

                documents.append((
                    doc["content"],
                    doc["formatted_source"],
                    doc["raw_source"],
                    doc["youtube_url"],
                    doc["score"]
                ))

            logger.info("[Search] " + "="*60)
            return documents

        except Exception as e:
            logger.error(f"Search failed: {e}")
            return []

    def _format_source(self, source_path: str) -> str:
        """Format source path into a readable name."""
        try:
            path = Path(source_path)
            filename = path.stem

            # Extract book/source info from path
            parts = path.parts

            # Find the book folder name
            book_name = None
            for part in parts:
                if "Book_" in part or "Book" in part:
                    book_name = part
                    break

            if book_name:
                # Clean up book name
                # e.g., "BB_Book_WhyWeGetSick" -> "Why We Get Sick (Bikman)"
                book_mapping = {
                    "BB_Book_WhyWeGetSick": "Why We Get Sick (Bikman)",
                    "BB_Book_HowNotToGetSick": "How Not To Get Sick (Bikman)",
                    "RL_Book_Metabolical": "Metabolical (Lustig)",
                    "RL_Book_FatChance": "Fat Chance (Lustig)",
                    "RL_Book_FatChanceCookbook": "Fat Chance Cookbook (Lustig)",
                    "MH_Book_PeganDiet": "The Pegan Diet (Hyman)",
                    "CM_Book_GoodEnergy": "Good Energy (Means)",
                }
                book_display = book_mapping.get(book_name, book_name)

                # Extract chapter/page info from filename
                chapter_match = re.search(r"chapter_(\d+)", filename, re.IGNORECASE)
                page_match = re.search(r"page_(\d+)", filename, re.IGNORECASE)

                if chapter_match:
                    return f"{book_display}, Chapter {chapter_match.group(1)}"
                elif page_match:
                    return f"{book_display}, Page {page_match.group(1)}"
                else:
                    return book_display

            # Check for transcript
            if "Transcript" in source_path or "transcript" in filename:
                return "Video Transcript - TheCureTheyHid"

            return filename

        except Exception:
            return source_path

    def build_context(
        self,
        query: str,
        k: int = 5,
        max_length: int = 8000
    ) -> Tuple[str, List[Tuple[str, str, float]]]:
        """
        Build context string from relevant documents.

        Args:
            query: Search query
            k: Number of documents to retrieve
            max_length: Maximum context length in characters

        Returns:
            Tuple of (context_string, source_documents)
            source_documents format: (content, formatted_source, score)
        """
        logger.info(f"[Context] Building context for query: {query[:50]}...")
        documents = self.search(query, k=k)

        if not documents:
            logger.info("[Context] No documents found")
            return "", []

        logger.info(f"[Context] Found {len(documents)} documents")
        context_parts = []
        current_length = 0
        simplified_docs = []  # For return value (content, source, score)

        for i, (content, formatted_source, raw_source, youtube_url, score) in enumerate(documents):
            logger.info(f"[Context] Doc {i+1}: source={formatted_source}, youtube_url={youtube_url}")

            # Build context entry with YouTube URL if available
            if youtube_url:
                entry = f"\n--- Source: {formatted_source} ---\n**YouTube:** {youtube_url}\n{content}\n"
            else:
                entry = f"\n--- Source: {formatted_source} ---\n{content}\n"

            if current_length + len(entry) > max_length:
                logger.info(f"[Context] Stopping at doc {i+1} due to max_length")
                break

            context_parts.append(entry)
            current_length += len(entry)

            # Add to simplified docs for return
            simplified_docs.append((content, formatted_source, score))

        context = "".join(context_parts)
        logger.info(f"[Context] Final: {len(context)} chars, {len(simplified_docs)} docs")
        return context, simplified_docs


# Singleton instance
_rag_service: Optional[RAGService] = None


def get_rag_service() -> RAGService:
    """Get or create RAG service singleton."""
    global _rag_service
    if _rag_service is None:
        _rag_service = RAGService()
    return _rag_service
