import type { components, operations } from './rawg-types';

const BASE_URL = 'https://api.rawg.io/api';
const API_KEY = import.meta.env.VITE_RAWG_API_KEY;

if (!API_KEY) {
  throw new Error('VITE_RAWG_API_KEY is not defined');
}

type RawgParameters<T extends keyof operations> = operations[T]['parameters'];
type RawgQuery<T extends keyof operations> = RawgParameters<T> extends { query?: infer Q } ? Q : never;
type RawgPath<T extends keyof operations> = RawgParameters<T> extends { path: infer P } ? P : never;
type RawgResponse<T extends keyof operations> = operations[T]['responses'][200]['content']['application/json'];

type UrlQuery = Record<string, string | number | boolean | null | undefined>;

function buildUrl(path: string, query?: UrlQuery) {
  const params = new URLSearchParams();
  params.set('key', API_KEY);

  if (query) {
    for (const [key, value] of Object.entries(query)) {
      if (value === undefined || value === null) continue;
      params.set(key, String(value));
    }
  }

  const queryString = params.toString();
  return `${BASE_URL}${path}${queryString ? `?${queryString}` : ''}`;
}

async function rawgFetch<T extends keyof operations>(url: string) {
  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(`RAWG API error ${response.status}: ${response.statusText}`);
  }

  return response.json() as Promise<RawgResponse<T>>;
}

function queryFromParams<T extends keyof operations>(params?: RawgQuery<T>) {
  if (!params) return undefined;
  return Object.fromEntries(
    Object.entries(params).filter(([, value]) => value !== undefined && value !== null)
  ) as UrlQuery;
}

export const rawgApi = {
  creatorRoles: {
    list(params?: RawgQuery<'creator-roles_list'>) {
      return rawgFetch<'creator-roles_list'>(buildUrl('/creator-roles', queryFromParams(params)));
    },
  },

  creators: {
    list(params?: RawgQuery<'creators_list'>) {
      return rawgFetch<'creators_list'>(buildUrl('/creators', queryFromParams(params)));
    },
    read(id: string) {
      return rawgFetch<'creators_read'>(buildUrl(`/creators/${encodeURIComponent(id)}`));
    },
  },

  developers: {
    list(params?: RawgQuery<'developers_list'>) {
      return rawgFetch<'developers_list'>(buildUrl('/developers', queryFromParams(params)));
    },
    read(id: number) {
      return rawgFetch<'developers_read'>(buildUrl(`/developers/${id}`));
    },
  },

  games: {
    list(params?: RawgQuery<'games_list'>) {
      return rawgFetch<'games_list'>(buildUrl('/games', queryFromParams(params)));
    },
    read(id: number | string) {
      return rawgFetch<'games_read'>(buildUrl(`/games/${encodeURIComponent(String(id))}`));
    },
    additions(game_pk: string, params?: RawgQuery<'games_additions_list'>) {
      return rawgFetch<'games_additions_list'>(buildUrl(`/games/${encodeURIComponent(game_pk)}/additions`, queryFromParams(params)));
    },
    developmentTeam(game_pk: string, params?: RawgQuery<'games_development-team_list'>) {
      return rawgFetch<'games_development-team_list'>(buildUrl(`/games/${encodeURIComponent(game_pk)}/development-team`, queryFromParams(params)));
    },
    gameSeries(game_pk: string, params?: RawgQuery<'games_game-series_list'>) {
      return rawgFetch<'games_game-series_list'>(buildUrl(`/games/${encodeURIComponent(game_pk)}/game-series`, queryFromParams(params)));
    },
    parentGames(game_pk: string, params?: RawgQuery<'games_parent-games_list'>) {
      return rawgFetch<'games_parent-games_list'>(buildUrl(`/games/${encodeURIComponent(game_pk)}/parent-games`, queryFromParams(params)));
    },
    screenshots(game_pk: string, params?: RawgQuery<'games_screenshots_list'>) {
      return rawgFetch<'games_screenshots_list'>(buildUrl(`/games/${encodeURIComponent(game_pk)}/screenshots`, queryFromParams(params)));
    },
    stores(game_pk: string, params?: RawgQuery<'games_stores_list'>) {
      return rawgFetch<'games_stores_list'>(buildUrl(`/games/${encodeURIComponent(game_pk)}/stores`, queryFromParams(params)));
    },
    achievements(id: number | string) {
      return rawgFetch<'games_achievements_read'>(buildUrl(`/games/${encodeURIComponent(String(id))}/achievements`));
    },
    movies(id: number | string) {
      return rawgFetch<'games_movies_read'>(buildUrl(`/games/${encodeURIComponent(String(id))}/movies`));
    },
    reddit(id: number | string) {
      return rawgFetch<'games_reddit_read'>(buildUrl(`/games/${encodeURIComponent(String(id))}/reddit`));
    },
    suggested(id: number | string) {
      return rawgFetch<'games_suggested_read'>(buildUrl(`/games/${encodeURIComponent(String(id))}/suggested`));
    },
    twitch(id: number | string) {
      return rawgFetch<'games_twitch_read'>(buildUrl(`/games/${encodeURIComponent(String(id))}/twitch`));
    },
    youtube(id: number | string) {
      return rawgFetch<'games_youtube_read'>(buildUrl(`/games/${encodeURIComponent(String(id))}/youtube`));
    },
  },

  genres: {
    list(params?: RawgQuery<'genres_list'>) {
      return rawgFetch<'genres_list'>(buildUrl('/genres', queryFromParams(params)));
    },
    read(id: number) {
      return rawgFetch<'genres_read'>(buildUrl(`/genres/${id}`));
    },
  },

  platforms: {
    list(params?: RawgQuery<'platforms_list'>) {
      return rawgFetch<'platforms_list'>(buildUrl('/platforms', queryFromParams(params)));
    },
    parents(params?: RawgQuery<'platforms_lists_parents_list'>) {
      return rawgFetch<'platforms_lists_parents_list'>(buildUrl('/platforms/lists/parents', queryFromParams(params)));
    },
    read(id: number) {
      return rawgFetch<'platforms_read'>(buildUrl(`/platforms/${id}`));
    },
  },

  publishers: {
    list(params?: RawgQuery<'publishers_list'>) {
      return rawgFetch<'publishers_list'>(buildUrl('/publishers', queryFromParams(params)));
    },
    read(id: number) {
      return rawgFetch<'publishers_read'>(buildUrl(`/publishers/${id}`));
    },
  },

  stores: {
    list(params?: RawgQuery<'stores_list'>) {
      return rawgFetch<'stores_list'>(buildUrl('/stores', queryFromParams(params)));
    },
    read(id: number) {
      return rawgFetch<'stores_read'>(buildUrl(`/stores/${id}`));
    },
  },

  tags: {
    list(params?: RawgQuery<'tags_list'>) {
      return rawgFetch<'tags_list'>(buildUrl('/tags', queryFromParams(params)));
    },
    read(id: number) {
      return rawgFetch<'tags_read'>(buildUrl(`/tags/${id}`));
    },
  },
};
