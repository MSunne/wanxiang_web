// App shell — top nav layout
function App() {
  const [route, setRoute] = useState({ page: "home" });
  const [notifOpen, setNotifOpen] = useState(false);
  const [credOpen, setCredOpen] = useState(false);
  const [publishAsset, setPublishAsset] = useState(null);
  const notifRef = useRef(), creditRef = useRef(), avatarRef = useRef();


  const openPublish = (asset) => setPublishAsset(asset || { name: "未命名内容", thumb: "linear-gradient(135deg,#2f6feb,#6366f1)", type: "video", size: "2.4MB", duration: "0:15" });

  return (
    <ToastProvider>
      <div style={{ height: "100vh", display: "flex", flexDirection: "column", background: "var(--bg-0)", color: "var(--fg-0)", overflow: "hidden" }}>
        <TopNav
          route={route} setRoute={setRoute}
          openNotifications={() => setNotifOpen(true)}
          openCredits={() => setRoute({ page: "credits" })}
          openProfile={() => setRoute({ page: "profile" })}
          notifRef={notifRef} creditRef={creditRef} avatarRef={avatarRef}
        />
        <div style={{ flex: 1, display: "flex", flexDirection: "column", minHeight: 0, position: "relative" }}>
          {route.page === "home" && <HomePage setRoute={setRoute} />}
          {route.page === "media" && <MediaPage route={route} setRoute={setRoute} openPublish={openPublish} />}
          {route.page === "office" && <OfficePage route={route} setRoute={setRoute} />}
          {route.page === "ai" && <GlobalAIPage />}
          {route.page === "profile" && <ProfilePage route={route} setRoute={setRoute} />}
          {route.page === "credits" && <CreditsPage route={route} setRoute={setRoute} />}
        </div>
        <NotificationsPopover open={notifOpen} anchor={notifRef} onClose={() => setNotifOpen(false)} />
        <CreditsPopover open={credOpen} anchor={creditRef} onClose={() => setCredOpen(false)} />
        <PublishModal open={!!publishAsset} asset={publishAsset} onClose={() => setPublishAsset(null)} />
      </div>
    </ToastProvider>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
