export type MeritAvatarState = 'waiting' | 'typing' | 'talking' | 'listening';

export default function MeritAvatar({
  state = 'waiting',
  size = 36,
}: {
  state?: MeritAvatarState;
  size?: number;
}) {
  const portrait = { waiting: 'smile', typing: 'thinking', talking: 'explaining', listening: 'listening' }[state];

  return (
    <img
      src={`./images/merit/${portrait}.webp`}
      alt=""
      width={size}
      height={size}
      className="shrink-0 rounded-full bg-accent-soft"
    />
  );
}
