import { Link } from 'react-router-dom';
import { useSuspenseQuery } from '@tanstack/react-query';
import { rawgApi } from "../../api/rawg-api";
import GameCard from '../../components/GameCard';

function Games() {
    const { data } = useSuspenseQuery({
        queryKey: ['games', 'topRated'],
        queryFn: () => rawgApi.games.list({ page_size: 10, ordering: 'released' }),
    });

    return (
        <section className="page-panel">
            <div className="panel-header">
                <h1>Games</h1>
                <p>Discover fresh games and useful information on one page.</p>
            </div>

            <div className="games-grid">
                {data?.results.map((game) => (
                    <GameCard key={game.id} game={game} />
                ))}
            </div>
        </section>
    );
}

export default Games;
