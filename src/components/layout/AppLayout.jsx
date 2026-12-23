import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";
import Navbar from "./Navbar";
export default function AppLayout() {
  return (
    <>
      <style>{`
        * {
          box-sizing: border-box;
        }

        body {
          margin: 0;
          background: #F7F5F0;
          font-family: 'DM Sans', Arial, sans-serif;
          color: #263D32;
        }

        .tap-layout {
          display: flex;
          min-height: 100vh;
        }

        .tap-main {
          flex: 1;
          min-width: 0;
          margin-left: 260px;
        }

        .tap-content {
          width: 100%;
          max-width: 1600px;
          padding: 32px 38px;
          margin: 0 auto;
        }

        @media(max-width: 900px) {
          .tap-main {
            margin-left: 0;
          }

          .tap-content {
            padding: 22px 16px;
          }
        }
      `}</style>

      <div className="tap-layout">
        <Sidebar />

        <div className="tap-main">
          <Navbar />

          <main className="tap-content">
            <Outlet />
          </main>
        </div>
      </div>
    </>
  );
}
