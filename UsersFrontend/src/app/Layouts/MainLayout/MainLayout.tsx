import { Outlet } from 'react-router-dom';
import NavBar from './NavBar';

function MainLayout() {
  return (
    <>
      <NavBar />
      <main className="flex min-h-[calc(100vh-80px)] flex-col bg-background">
        <Outlet />
      </main>
    </>
  );
}

export default MainLayout;
