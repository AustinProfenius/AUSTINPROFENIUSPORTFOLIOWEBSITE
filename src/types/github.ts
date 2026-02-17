export interface GitHubRepo {
  name: string;
  description: string | null;
  stars: number;
  language: string | null;
  updatedAt: string;
  url: string;
  fork: boolean;
}
