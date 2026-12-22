import { I18nProvider, RouterProvider, Toast } from '@heroui/react';
import { useTranslation } from 'react-i18next';
import {
  Navigate,
  Route,
  Routes,
  useHref,
  useNavigate,
} from 'react-router-dom';
import RequireAuth from './components/Auth/RequireAuth';
import RequireEvent from './components/Auth/RequireEvent';
import CurrentGame from './components/CurrentGame/CurrentGame';
import Draft from './components/Draft/Draft';
import EventCreate from './components/Events/EventCreate';
import EventLayout from './components/Events/EventLayout';
import EventManage from './components/Events/EventManage';
import EventOverview from './components/Events/EventOverview';
import EventRating from './components/Events/EventRating';
import TournamentScreen from './components/Events/TournamentScreen';
import TournamentDesk from './components/Events/TournamentDesk';
import EventPlayerStats from './components/Events/EventPlayerStats';
import EventsList from './components/Events/EventsList';
import FinishedGames from './components/Events/FinishedGames';
import LiveGames from './components/Events/LiveGames';
import GameResult from './components/GameResult/GameResult';
import GuideIndex from './components/Guide/GuideIndex';
import GuideOrganizers from './components/Guide/GuideOrganizers';
import GuidePlayers from './components/Guide/GuidePlayers';
import GuideReferees from './components/Guide/GuideReferees';
import GuideStart from './components/Guide/GuideStart';
import GuideTournaments from './components/Guide/GuideTournaments';
import History from './components/History/History';
import LoginPage from './components/Login/Login';
import CheckEmailPage from './components/Login/CheckEmail';
import ForgotPasswordPage from './components/Login/ForgotPassword';
import ResetPasswordPage from './components/Login/ResetPassword';
import VerifyEmailPage from './components/Login/VerifyEmail';
import JoinEvent from './components/Join/JoinEvent';
import Landing from './components/Main/Landing';
import ProfilePage from './components/Profile/Profile';
import SettingsPage from './components/Settings/Settings';
import ViewGame from './components/ViewGame/ViewGame';
import AssistantLayout from './layouts/AssistantLayout';
import EventPagesLayout from './layouts/EventPagesLayout';
import RootLayout from './layouts/RootLayout';
import NavigateSetter from './providers/auth/NavigateSetter';

function App() {
  const navigate = useNavigate();
  const { i18n } = useTranslation();

  return (
    // I18nProvider gives HeroUI's own texts and formats (close buttons, dates)
    // the app's language. RouterProvider lets HeroUI links and menu items with
    // href navigate through react-router instead of reloading the page.
    <I18nProvider locale={i18n.language}>
      <RouterProvider navigate={navigate} useHref={useHref}>
        <Toast.Provider
          placement="bottom start"
          width="min(460px, calc(100vw - 2rem))"
        />
        <NavigateSetter />
        <Routes>
          <Route element={<RootLayout />}>
            <Route element={<AssistantLayout />}>
              <Route path="/" element={<Landing />} />
              <Route path="/login" element={<LoginPage />} />
              <Route
                path="/signup"
                element={<Navigate to="/login?tab=signup" replace />}
              />
              <Route path="/check-email" element={<CheckEmailPage />} />
              <Route path="/verify-email" element={<VerifyEmailPage />} />
              <Route path="/forgot-password" element={<ForgotPasswordPage />} />
              <Route path="/reset-password" element={<ResetPasswordPage />} />
              <Route path="/settings" element={<SettingsPage />} />
              <Route path="/guide" element={<GuideIndex />} />
              <Route path="/guide/start" element={<GuideStart />} />
              <Route path="/guide/players" element={<GuidePlayers />} />
              <Route path="/guide/referees" element={<GuideReferees />} />
              <Route path="/guide/organizers" element={<GuideOrganizers />} />
              <Route path="/guide/tournaments" element={<GuideTournaments />} />
              <Route path="/join/:token" element={<JoinEvent />} />

              <Route element={<RequireAuth />}>
                <Route path="/profile" element={<ProfilePage />} />

                <Route element={<RequireEvent />}>
                  <Route path="/now" element={<CurrentGame />} />
                  <Route path="/last" element={<GameResult />} />
                  <Route path="/new" element={<Draft />} />
                  <Route path="/history" element={<History />} />
                </Route>
              </Route>

              <Route
                path="/event/:eventId/game/:gameId"
                element={<ViewGame />}
              />
            </Route>

            <Route element={<EventPagesLayout />}>
              <Route path="/events">
                <Route index element={<EventsList />} />
                <Route element={<RequireAuth />}>
                  <Route path="new" element={<EventCreate />} />
                </Route>
              </Route>

              <Route path="/event/:eventId" element={<EventLayout />}>
                <Route index element={<EventOverview />} />
                <Route path="manage" element={<EventManage />} />
                <Route path="rating" element={<EventRating />} />
                <Route path="tournament" element={<TournamentDesk />} />
                <Route path="screen" element={<TournamentScreen />} />
                <Route path="player/:playerId" element={<EventPlayerStats />} />
                <Route path="games/live" element={<LiveGames />} />
                <Route path="games/finished" element={<FinishedGames />} />
              </Route>
            </Route>
          </Route>
        </Routes>
      </RouterProvider>
    </I18nProvider>
  );
}

export default App;
