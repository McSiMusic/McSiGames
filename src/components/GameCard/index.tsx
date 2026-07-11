import { Link } from 'react-router-dom';
import type { components } from '../../api/rawg-types';

type Game = components['schemas']['Game'];

type GameCardProps = {
  game: Game;
};

function GameCard({ game }: GameCardProps) {
  return (
    <article className="game-card">
      <div className="game-cover">
        {game.background_image ? (
          <img src={game.background_image} alt={game.name} />
        ) : (
          <div className="game-cover-fallback">No cover</div>
        )}
      </div>
      <div className="game-card-body">
        <div>
          <h2>{game.name}</h2>
          <p>{game.released ? `Released: ${game.released}` : 'Release date unknown'}</p>
        </div>
        <Link to={`/game/${game.id}`} className="game-card-action">
          Learn more
        </Link>
      </div>
    </article>
  );
}

export default GameCard;
