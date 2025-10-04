import React from "react";

const RemoteHeader = React.lazy(() => import("header_app/Header"));
const RemoteSidebar = React.lazy(() => import("sidebar_app/Sidebar"));
const RemoteContent = React.lazy(() => import("content_app/Content"));
const RemoteFooter = React.lazy(() => import("footer_app/Footer"));

export default function App() {
  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100vh" }}>
      <React.Suspense fallback={<div>Loading Header...</div>}>
        <RemoteHeader />
      </React.Suspense>

      <div style={{ display: "flex", flex: 1 }}>
        <React.Suspense fallback={<div>Loading Sidebar...</div>}>
          <RemoteSidebar />
        </React.Suspense>

        <React.Suspense fallback={<div>Loading Content...</div>}>
          <RemoteContent />
        </React.Suspense>
      </div>

      <React.Suspense fallback={<div>Loading Footer...</div>}>
        <RemoteFooter />
      </React.Suspense>
    </div>
  );
}
