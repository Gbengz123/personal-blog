import { Outlet } from 'react-router-dom';
import MenuBar from './MenuBar';
import Footer from './Footer';

function MainLayout() {
  return (
    <>
      <MenuBar />
      <main>
        <Outlet />
      </main>
      <Footer />
    </>
  );
}

export default MainLayout;
