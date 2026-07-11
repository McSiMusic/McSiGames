import { Link, useParams } from 'react-router-dom';
import { useSuspenseQueries } from '@tanstack/react-query';
import { rawgApi } from '../../api/rawg-api';

function GameDetails() {
  const { id } = useParams();
  if (!id) {
    throw new Error('Game ID is required');
  }

  const [gameQuery, screenshotsQuery] = useSuspenseQueries({
    queries: [
      {
        queryKey: ['game', id],
        queryFn: () => rawgApi.games.read(id),
      },
      {
        queryKey: ['gameScreenshots', id],
        queryFn: () => rawgApi.games.screenshots(id, { page_size: 12 }),
      },
    ],
  });

  const game = gameQuery.data;
  const screenshots = screenshotsQuery.data?.results || [];

  return (
    <section className="page-panel game-detail">
      <div className="detail-header">
        <div
          className="detail-hero"
          style={{ backgroundImage: `url(${game.background_image_additional || game.background_image || ''})` }}
        >
          <div className="detail-hero-overlay">
            <div className="detail-hero-copy">
              <p className="detail-hero-subtitle">Game details</p>
              <h1>{game.name}</h1>
              <p className="detail-hero-meta">
                {game.released ? `Released ${game.released}` : 'Release date unknown'} · Rating {game.rating?.toFixed(1)} / {game.rating_top ?? 5}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="detail-body">
        <div className="detail-main">
          <div className="detail-summary">
            <p className="detail-stat">Metacritic: {game.metacritic ?? 'N/A'}</p>
            <p className="detail-stat">Playtime: {game.playtime ? `${game.playtime}h` : 'Unknown'}</p>
            <p className="detail-stat">YouTube items: {game.youtube_count ?? '0'}</p>
          </div>

          <div className="game-description">
            {game.description ? (
              <div dangerouslySetInnerHTML={{ __html: game.description }} />
            ) : (
              <p>Description not available.</p>
            )}
          </div>

          {screenshots.length > 0 && (
            <div className="screenshots-section">
              <h2>Screenshots</h2>
              <div className="screenshots-grid">
                {screenshots.map((screenshot) => (
                  <div key={screenshot.id} className="screenshot-card">
                    <img src={screenshot.image} alt={`Screenshot ${screenshot.id}`} />
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        <aside className="detail-side">
          <div className="detail-panel">
            <h2>Quick facts</h2>
            <ul className="detail-info-list">
              <li><strong>Slug</strong><span>{game.slug || '—'}</span></li>
              <li><strong>Original name</strong><span>{game.name_original || '—'}</span></li>
              <li><strong>Website</strong><span>{game.website ? <a href={game.website} target="_blank" rel="noreferrer">Visit</a> : '—'}</span></li>
              <li><strong>Reddit</strong><span>{game.reddit_url ? <a href={game.reddit_url.startsWith('http') ? game.reddit_url : `https://${game.reddit_url}`} target="_blank" rel="noreferrer">Open</a> : '—'}</span></li>
              <li><strong>Platforms</strong><span>{game.platforms?.map((item) => item.platform?.name).filter(Boolean).join(', ') || '—'}</span></li>
            </ul>
          </div>

          <div className="detail-panel">
            <h2>Navigation</h2>
            <Link className="detail-back" to="/">← Back to games</Link>
          </div>
        </aside>
      </div>
    </section>
  );
}

export default GameDetails;
