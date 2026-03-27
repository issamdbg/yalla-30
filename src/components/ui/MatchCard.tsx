import { teams } from '../../data/teams';
import type { Match } from '../../data/matches';
import { stadiums } from '../../data/stadiums';
import { MapPin, Clock } from 'lucide-react';

interface MatchCardProps {
  match: Match;
}

export function MatchCard({ match }: MatchCardProps) {
  const homeTeam = teams.find(t => t.id === match.homeTeamId);
  const awayTeam = teams.find(t => t.id === match.awayTeamId);
  const stadium = stadiums.find(s => s.id === match.stadiumId);

  const matchDate = new Date(match.date);

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow overflow-hidden">
      <div className="flex justify-between items-center px-4 py-3 bg-gray-50 border-b border-gray-100 text-xs font-semibold text-gray-500 uppercase tracking-wider">
        <span>{match.stage} • {match.groupId?.replace('-', ' ')}</span>
        <div className="flex items-center gap-2">
          {match.status === 'live' && (
            <span className="flex items-center gap-1 text-red-600">
              <span className="w-2 h-2 rounded-full bg-red-600 animate-pulse"></span>
              Live
            </span>
          )}
          {match.status === 'finished' && <span className="text-gray-600">FT</span>}
          {match.status === 'upcoming' && <span>{matchDate.toLocaleDateString()}</span>}
        </div>
      </div>

      <div className="p-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex flex-col items-center gap-2 w-1/3 text-center">
            <div className="w-16 h-12 bg-gray-100 rounded flex items-center justify-center text-3xl shadow-sm overflow-hidden relative">
               <img src={`https://flagcdn.com/w80/${homeTeam?.flagUrl.toLowerCase()}.png`} alt={homeTeam?.nameKey} className="w-full h-full object-cover" />
            </div>
            <span className="font-bold text-gray-900">{homeTeam?.nameKey}</span>
          </div>

          <div className="w-1/3 flex flex-col items-center justify-center">
            {match.status === 'upcoming' ? (
              <div className="text-2xl font-bold text-gray-400">VS</div>
            ) : (
              <div className="flex items-center gap-3">
                <span className={`text-4xl font-extrabold ${match.homeScore! > match.awayScore! ? 'text-gray-900' : 'text-gray-400'}`}>
                  {match.homeScore}
                </span>
                <span className="text-xl text-gray-300">-</span>
                <span className={`text-4xl font-extrabold ${match.awayScore! > match.homeScore! ? 'text-gray-900' : 'text-gray-400'}`}>
                  {match.awayScore}
                </span>
              </div>
            )}

            {match.status === 'upcoming' && (
              <div className="flex items-center gap-1 text-sm text-gray-500 mt-2 font-medium">
                <Clock className="w-3.5 h-3.5" />
                <span>{matchDate.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
              </div>
            )}
          </div>

          <div className="flex flex-col items-center gap-2 w-1/3 text-center">
            <div className="w-16 h-12 bg-gray-100 rounded flex items-center justify-center text-3xl shadow-sm overflow-hidden relative">
               <img src={`https://flagcdn.com/w80/${awayTeam?.flagUrl.toLowerCase()}.png`} alt={awayTeam?.nameKey} className="w-full h-full object-cover" />
            </div>
            <span className="font-bold text-gray-900">{awayTeam?.nameKey}</span>
          </div>
        </div>

        <div className="flex items-center justify-center gap-1 text-sm text-gray-500 bg-gray-50 py-2 rounded-lg">
          <MapPin className="w-4 h-4 text-morocco-gold" />
          <span>{stadium?.name}</span>
        </div>
      </div>
    </div>
  );
}
