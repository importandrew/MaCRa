import UserAvatar from '../UserAvatar';

// SeatName is the top line of a seat at the table: the player's wind, avatar
// and name.
export default function SeatName({
  player,
}: {
  player: { name: string; wind: string };
}) {
  return (
    <span className="table-seat-name text-ellipsis">
      <span className="shrink-0">{player.wind}</span>
      <UserAvatar name={player.name} className="table-avatar shrink-0" />
      <span className="min-w-0 truncate">{player.name}</span>
    </span>
  );
}
