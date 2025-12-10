export interface Article {
  id: string;
  title: string;
  author: string;
  content: string; // markdown content
  publishedAt: string; // ISO date 8601 string
}

const API_BASE_URL = import.meta.env.VITE_API_URL;

export async function fetchArticles(): Promise<Article[]> {
    const response = await fetch(`${API_BASE_URL}/articles`);
    if (!response.ok) {
        // api error handling
        throw new Error('Failed to fetch articles');
    }

    return response.json();
}