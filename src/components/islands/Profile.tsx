import ProfileCard from '../rb/ProfileCard';
import { mailto } from './mail';

type Props = { avatar: string; title: string; status: string; contact: string };

export default function Profile({ avatar, title, status, contact }: Props) {
  return (
    <ProfileCard
      avatarUrl={avatar}
      miniAvatarUrl={avatar}
      name="Paul Barbaste"
      title={title}
      handle="paulbarbaste"
      status={status}
      statusColor="#a78bfa"
      contactText={contact}
      onContactClick={mailto}
      enableTilt
      holo={0.7}
      glare={0.45}
    />
  );
}
