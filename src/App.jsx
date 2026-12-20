import ProfileCard from './components/ProfileCard.jsx';
import { profile } from './data/profile.js';

export default function App() {
  return (
    <main className="grid min-h-screen place-items-center bg-slate-100 p-4 sm:p-8">
      <ProfileCard profile={profile} />
    </main>
  );
}
