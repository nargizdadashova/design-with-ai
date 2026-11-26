import { useState } from "react";

const desks = [
  { id: "A-01", area: "Sessiz Alan", floor: "1. Kat", kind: "Tekli masa", window: true, outlet: true, available: true, x: 23, y: 27 },
  { id: "A-03", area: "Sessiz Alan", floor: "1. Kat", kind: "Tekli masa", window: false, outlet: true, available: true, x: 43, y: 27 },
  { id: "B-02", area: "Ortak Çalışma", floor: "1. Kat", kind: "Geniş masa", window: false, outlet: true, available: false, x: 23, y: 69 },
  { id: "B-04", area: "Ortak Çalışma", floor: "1. Kat", kind: "Geniş masa", window: true, outlet: true, available: true, x: 43, y: 69 },
  { id: "A-12", area: "Sessiz Alan", floor: "2. Kat", kind: "Tekli masa", window: true, outlet: true, available: true, x: 23, y: 27 },
  { id: "A-14", area: "Sessiz Alan", floor: "2. Kat", kind: "Tekli masa", window: true, outlet: true, available: true, x: 43, y: 27 },
  { id: "A-16", area: "Sessiz Alan", floor: "2. Kat", kind: "Tekli masa", window: false, outlet: true, available: false, x: 63, y: 27 },
  { id: "B-03", area: "Ortak Çalışma", floor: "2. Kat", kind: "Geniş masa", window: false, outlet: true, available: true, x: 23, y: 69 },
  { id: "B-05", area: "Ortak Çalışma", floor: "2. Kat", kind: "Geniş masa", window: true, outlet: false, available: true, x: 43, y: 69 },
  { id: "B-07", area: "Ortak Çalışma", floor: "2. Kat", kind: "Geniş masa", window: false, outlet: true, available: false, x: 63, y: 69 },
  { id: "C-11", area: "Sessiz Alan", floor: "3. Kat", kind: "Tekli masa", window: true, outlet: true, available: true, x: 23, y: 27 },
  { id: "C-13", area: "Sessiz Alan", floor: "3. Kat", kind: "Tekli masa", window: false, outlet: true, available: false, x: 43, y: 27 },
  { id: "D-02", area: "Ortak Çalışma", floor: "3. Kat", kind: "Geniş masa", window: true, outlet: true, available: true, x: 23, y: 69 },
  { id: "D-04", area: "Ortak Çalışma", floor: "3. Kat", kind: "Geniş masa", window: false, outlet: true, available: true, x: 43, y: 69 },
];

function Icon({ name, size = 18 }) {
  const paths = {
    search: <><circle cx="11" cy="11" r="7" /><path d="m16 16 4 4" /></>,
    calendar: <><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M16 3v4M8 3v4M3 11h18" /></>,
    clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
    pin: <><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2.5" /></>,
    zap: <path d="m13 2-3 8h7l-6 12 1-9H6l7-11Z" />,
    wifi: <><path d="M5 9a11 11 0 0 1 14 0M8 12a6.5 6.5 0 0 1 8 0M11 15a2 2 0 0 1 2 0" /><circle cx="12" cy="19" r="1" /></>,
    arrow: <><path d="M5 12h14M13 6l6 6-6 6" /></>,
    close: <><path d="m6 6 12 12M18 6 6 18" /></>,
    check: <path d="m5 12 4 4L19 6" />,
    book: <><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" /><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2Z" /></>,
  };
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>;
}

export default function App() {
  const [floor, setFloor] = useState("2. Kat");
  const [area, setArea] = useState("Tüm alanlar");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedDesk, setSelectedDesk] = useState(null);
  const [reservedDesk, setReservedDesk] = useState(null);
  const [notice, setNotice] = useState("");

  const visibleDesks = desks.filter((desk) => {
    const query = searchQuery.trim().toLocaleLowerCase("tr");
    const matchesQuery = !query || `${desk.id} ${desk.area} ${desk.kind} ${desk.window ? "pencere" : ""} ${desk.outlet ? "priz" : ""}`.toLocaleLowerCase("tr").includes(query);
    return desk.floor === floor && (area === "Tüm alanlar" || desk.area === area) && matchesQuery;
  });

  function reserveDesk(desk) {
    setReservedDesk(desk.id);
    setNotice(`${desk.id} numaralı masa bugün 14.00–16.00 için rezerve edildi.`);
    window.setTimeout(() => setNotice(""), 3800);
  }

  return (
    <div className="app-shell">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');
        :root{font-family:'DM Sans',sans-serif;color:#202b27;background:#f5f6f2;font-synthesis:none;text-rendering:optimizeLegibility}
        *{box-sizing:border-box}
        body{margin:0;min-width:320px}
        button,select{font:inherit}
        button{cursor:pointer}
        .app-shell{min-height:100vh;background:#f5f6f2}
        .layout{display:grid;grid-template-columns:244px minmax(0,1fr);min-height:100vh;max-width:1600px;margin:0 auto}
        .sidebar{background:#fff;border-right:1px solid #e9ece6;padding:27px 18px;display:flex;flex-direction:column}
        .brand{display:flex;align-items:center;gap:11px;padding:0 10px 38px;color:#213e34}
        .brand-mark{width:37px;height:37px;display:grid;place-items:center;background:#dcece3;border-radius:12px;color:#28634d}
        .brand-name{font-family:Manrope,sans-serif;font-size:15px;font-weight:800;letter-spacing:-.4px}
        .brand-sub{font-size:10px;color:#829087;margin-top:2px;letter-spacing:.7px;text-transform:uppercase}
        .nav-label{font-size:10px;font-weight:700;color:#9aa39c;text-transform:uppercase;letter-spacing:1px;padding:0 12px;margin:0 0 10px}
        .nav-list{display:grid;gap:5px}
        .nav-item{border:0;background:transparent;color:#727e76;display:flex;align-items:center;gap:12px;padding:11px 12px;border-radius:10px;text-align:left;font-size:13px;font-weight:600}
        .nav-item.active{color:#28634d;background:#edf5ef}
        .nav-item:hover{background:#f4f7f3}
        .nav-item.active:hover{background:#edf5ef}
        .sidebar-bottom{margin-top:auto}
        .help-card{padding:16px;background:#f5f7f3;border:1px solid #edf0ea;border-radius:13px;margin:0 4px 20px}
        .help-card strong{display:block;font-size:12px;margin-bottom:5px}
        .help-card p{font-size:11px;line-height:1.55;color:#7e8981;margin:0 0 11px}
        .help-link{color:#28634d;font-weight:700;font-size:11px;text-decoration:none}
        .profile{border-top:1px solid #edf0ea;padding:17px 7px 0;display:flex;align-items:center;gap:10px}
        .avatar{width:34px;height:34px;background:#f0d7c5;color:#754d36;border-radius:50%;display:grid;place-items:center;font-size:11px;font-weight:700}
        .profile-name{font-size:12px;font-weight:700}
        .profile-email{font-size:10px;color:#909a92;margin-top:3px}
        .main{padding:0 40px 42px;min-width:0}
        .topbar{height:82px;display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #e7eae4}
        .breadcrumb{font-size:12px;color:#8b958d}
        .breadcrumb b{color:#45534a;font-weight:600}
        .top-actions{display:flex;align-items:center;gap:13px}
        .icon-button{width:37px;height:37px;border:1px solid #e8ebe5;background:#fff;color:#737f77;border-radius:10px;display:grid;place-items:center;position:relative}
        .notification-dot{position:absolute;width:6px;height:6px;border-radius:50%;background:#df795b;right:8px;top:7px;border:1px solid white}
        .date-chip{display:flex;align-items:center;gap:8px;padding:9px 12px;border:1px solid #e8ebe5;background:#fff;border-radius:9px;color:#56635a;font-size:11px;font-weight:600}
        .page-heading{display:flex;align-items:flex-end;justify-content:space-between;margin:33px 0 24px;gap:18px}
        h1{font-family:Manrope,sans-serif;font-size:27px;line-height:1.2;letter-spacing:-1px;margin:0;color:#23372e}
        .page-heading p{margin:8px 0 0;color:#828d84;font-size:13px}
        .heading-note{display:flex;align-items:center;gap:7px;color:#748078;font-size:11px;padding:9px 12px;background:#fff;border:1px solid #e8ebe5;border-radius:9px;white-space:nowrap}
        .heading-note span{width:7px;height:7px;border-radius:50%;background:#64a17d}
        .filter-bar{background:#fff;border:1px solid #e8ebe5;border-radius:13px;padding:13px;display:flex;align-items:center;gap:10px;margin-bottom:22px}
        .searchbox{display:flex;align-items:center;gap:9px;flex:1;min-width:160px;padding:0 10px;color:#98a199}
        .searchbox input{border:0;outline:0;width:100%;font-size:12px;color:#36453b;background:transparent}
        .searchbox input::placeholder{color:#a0a9a2}
        .divider{height:28px;width:1px;background:#edf0ea}
        .filter-select{border:0;outline:0;color:#536157;font-size:11px;font-weight:600;background:white;padding:7px 5px}
        .filter-control{display:flex;align-items:center;gap:7px;color:#8c978e;padding:0 4px}
        .filter-control select{max-width:125px}
        .filter-button{border:0;background:#28634d;color:white;border-radius:8px;padding:11px 17px;font-size:11px;font-weight:700;white-space:nowrap}
        .filter-button:hover,.reserve-button:hover{background:#1e513e}
        .stats{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px;margin-bottom:24px}
        .stat-card{background:#fff;border:1px solid #e9ece6;border-radius:12px;padding:16px 18px;display:flex;justify-content:space-between;align-items:center}
        .stat-label{font-size:11px;color:#879188;margin-bottom:8px}
        .stat-value{font-family:Manrope,sans-serif;font-size:21px;font-weight:800;letter-spacing:-.7px;color:#293b31}
        .stat-value small{font-family:'DM Sans',sans-serif;font-size:11px;font-weight:500;letter-spacing:0;color:#9aa39b}
        .stat-icon{width:37px;height:37px;border-radius:11px;display:grid;place-items:center;color:#478365;background:#edf5ef}
        .stat-card:nth-child(2) .stat-icon{background:#f9f1e7;color:#bc8852}
        .stat-card:nth-child(3) .stat-icon{background:#eff1f7;color:#7a84a1}
        .content-grid{display:grid;grid-template-columns:minmax(0,1.42fr) minmax(310px,.88fr);gap:17px;align-items:start}
        .panel{background:#fff;border:1px solid #e8ebe5;border-radius:13px;overflow:hidden}
        .panel-head{padding:18px 19px 15px;display:flex;align-items:center;justify-content:space-between;gap:12px}
        .panel-title{font-family:Manrope,sans-serif;font-weight:800;font-size:14px;letter-spacing:-.3px;color:#2d3e34}
        .panel-subtitle{font-size:10px;color:#9aa39b;margin-top:4px}
        .floor-tabs{display:flex;gap:4px;padding:3px;background:#f3f5f1;border-radius:8px}
        .floor-tab{border:0;background:transparent;color:#818c83;padding:7px 10px;border-radius:6px;font-size:10px;font-weight:600}
        .floor-tab.active{background:white;color:#28634d;box-shadow:0 1px 3px #223a2914}
        .map-wrap{padding:0 16px 14px}
        .map{height:275px;position:relative;border:1px solid #e6ebe3;border-radius:10px;overflow:hidden;background-color:#fbfcf9;background-image:linear-gradient(#eef1eb 1px,transparent 1px),linear-gradient(90deg,#eef1eb 1px,transparent 1px);background-size:27px 27px}
        .map-room{position:absolute;background:#f0f3ed;border:1px solid #e0e6dc;border-radius:7px}
        .room-a{top:12%;left:10%;width:71%;height:34%}
        .room-b{top:54%;left:10%;width:71%;height:34%}
        .map-zone-label{position:absolute;left:15%;font-size:9px;color:#8e9a90;font-weight:700;letter-spacing:.35px}
        .label-a{top:15%}.label-b{top:57%}
        .map-side{position:absolute;top:12%;right:5%;width:10%;height:76%;border:1px solid #e3e8df;border-radius:7px;background:#f8faf6;display:flex;align-items:center;justify-content:center;writing-mode:vertical-rl;transform:rotate(180deg);font-size:8px;color:#9ba59c;letter-spacing:.7px}
        .desk-dot{position:absolute;transform:translate(-50%,-50%);width:29px;height:25px;border:1px solid #9fc2aa;background:#dceddf;color:#3e7857;border-radius:7px;display:grid;place-items:center;font-size:8px;font-weight:700;transition:transform .15s,box-shadow .15s}
        .desk-dot.available:hover,.desk-dot.selected{transform:translate(-50%,-50%) scale(1.13);box-shadow:0 3px 8px #2b68452b;border-color:#478665}
        .desk-dot.unavailable{background:#f2e8e4;color:#c28a78;border-color:#ead6ce}
        .desk-dot.selected{background:#28634d;color:white}
        .map-legend{display:flex;gap:15px;padding:12px 3px 0;font-size:9px;color:#829087}
        .legend-item{display:flex;align-items:center;gap:6px}
        .legend-swatch{width:9px;height:9px;border-radius:3px;background:#dceddf;border:1px solid #9fc2aa}
        .legend-swatch.busy{background:#f2e8e4;border-color:#ead6ce}
        .legend-swatch.selected{background:#28634d;border-color:#28634d}
        .desk-panel .panel-head{padding-bottom:11px}
        .desk-count{font-size:10px;color:#8b968d}
        .desk-list{padding:0 13px 10px;display:grid;gap:8px}
        .desk-card{border:1px solid #edf0eb;border-radius:10px;padding:12px;transition:border-color .15s,background .15s}
        .desk-card.selected{border-color:#9fc6ad;background:#f8fbf8}
        .desk-card-top{display:flex;justify-content:space-between;align-items:center}
        .desk-name{font-size:12px;font-weight:700;color:#35443a}
        .availability{font-size:9px;color:#568366;background:#edf5ef;padding:5px 7px;border-radius:20px;font-weight:700}
        .availability.busy{color:#bd826f;background:#f8efeb}
        .desk-type{font-size:10px;color:#8c968e;margin-top:5px}
        .desk-features{display:flex;align-items:center;gap:12px;color:#89948b;font-size:9px;margin-top:11px}
        .feature{display:flex;align-items:center;gap:4px}
        .desk-footer{display:flex;justify-content:space-between;align-items:center;border-top:1px solid #f0f2ed;margin-top:11px;padding-top:10px}
        .desk-area{font-size:9px;color:#858f87}
        .select-link{border:0;background:transparent;color:#397254;font-size:10px;font-weight:700;padding:3px}
        .select-link:disabled{color:#b4bcb5;cursor:not-allowed}
        .no-desks{padding:28px 15px;text-align:center;color:#89948b;font-size:11px}
        .reservation-bar{border-top:1px solid #edf0ea;padding:14px 16px;display:flex;align-items:center;justify-content:space-between;gap:12px;background:#fcfdfb}
        .reservation-copy{font-size:10px;color:#8b968d;line-height:1.5}
        .reservation-copy strong{display:block;color:#435249;font-size:11px;margin-bottom:2px}
        .reserve-button{border:0;background:#28634d;color:white;border-radius:8px;padding:11px 14px;font-size:10px;font-weight:700;white-space:nowrap}
        .reserve-button:disabled{background:#dce4dd;color:#9ca89f;cursor:not-allowed}
        .notice{position:fixed;right:24px;bottom:24px;z-index:5;display:flex;align-items:center;gap:10px;background:#243c30;color:#fff;padding:14px 17px;border-radius:10px;box-shadow:0 10px 30px #213b2d26;font-size:12px;max-width:calc(100vw - 32px);animation:slide-in .2s ease-out}
        .notice-icon{width:22px;height:22px;border-radius:50%;display:grid;place-items:center;background:#46795c;color:#fff;flex:none}
        @keyframes slide-in{from{transform:translateY(8px);opacity:0}to{transform:translateY(0);opacity:1}}
        @media(max-width:1050px){.main{padding-left:25px;padding-right:25px}.content-grid{grid-template-columns:minmax(0,1.15fr) minmax(290px,.85fr)}}
        @media(max-width:800px){.layout{grid-template-columns:68px minmax(0,1fr)}.sidebar{padding:20px 10px}.brand{justify-content:center;padding:0 0 32px}.brand-name,.brand-sub,.nav-label,.nav-item span,.help-card,.profile-copy{display:none}.nav-item{justify-content:center;padding:12px 0}.profile{justify-content:center;padding:16px 0 0}.main{padding:0 20px 30px}.content-grid{grid-template-columns:1fr}.desk-panel{display:grid;grid-template-columns:1fr}.desk-list{grid-template-columns:repeat(2,minmax(0,1fr))}}
        @media(max-width:560px){.main{padding:0 14px 24px}.topbar{height:65px}.date-chip{font-size:0;padding:9px}.date-chip svg{width:17px}.page-heading{align-items:flex-start;flex-direction:column;margin:25px 0 18px}h1{font-size:24px}.heading-note{font-size:10px}.filter-bar{flex-wrap:wrap;gap:7px;padding:10px}.searchbox{flex-basis:100%;padding:5px 3px 10px;border-bottom:1px solid #edf0ea}.divider{display:none}.filter-control{flex:1;padding:2px}.filter-control select{max-width:none;width:100%;font-size:10px}.filter-button{flex:1;padding:10px}.stats{gap:7px}.stat-card{padding:12px 10px;align-items:flex-start}.stat-label{font-size:9px}.stat-value{font-size:18px}.stat-value small{font-size:9px}.stat-icon{width:29px;height:29px}.panel-head{padding:15px 13px 12px}.map-wrap{padding:0 10px 12px}.map{height:230px}.map-room{left:7%;width:78%}.map-side{right:4%;width:9%}.map-zone-label{left:12%}.desk-list{grid-template-columns:1fr}.reservation-bar{align-items:flex-start;flex-direction:column}.reserve-button{width:100%}.notice{right:12px;bottom:12px;font-size:11px}}
      `}</style>
      <div className="layout">
        <aside className="sidebar">
          <div className="brand">
            <div className="brand-mark"><Icon name="book" size={19} /></div>
            <div><div className="brand-name">Kütüphane</div><div className="brand-sub">Kampüs çalışma alanı</div></div>
          </div>
          <div className="nav-label">ÇALIŞMA ALANI</div>
          <nav className="nav-list" aria-label="Ana menü">
            <button className="nav-item active"><Icon name="search" /><span>Masa bul</span></button>
            <button className="nav-item"><Icon name="calendar" /><span>Rezervasyonlarım</span></button>
            <button className="nav-item"><Icon name="clock" /><span>Geçmiş</span></button>
          </nav>
          <div className="sidebar-bottom">
            <div className="help-card"><strong>Bir sorunuz mu var?</strong><p>Çalışma alanları ve rezervasyonlar hakkında bilgi alın.</p><a className="help-link" href="mailto:kutuphane@universite.edu">Kütüphaneye ulaşın →</a></div>
            <div className="profile"><div className="avatar">AY</div><div className="profile-copy"><div className="profile-name">Ayşe Yılmaz</div><div className="profile-email">Öğrenci hesabı</div></div></div>
          </div>
        </aside>

        <main className="main">
          <header className="topbar">
            <div className="breadcrumb">Çalışma alanı <span> / </span> <b>Masa bul</b></div>
            <div className="top-actions">
              <button className="icon-button" aria-label="Bildirimler"><span className="notification-dot" /><Icon name="calendar" size={16} /></button>
              <div className="date-chip"><Icon name="calendar" size={15} /> 12 Kasım 2024, Salı</div>
            </div>
          </header>

          <section className="page-heading">
            <div><h1>Çalışma masanı bul</h1><p>Kütüphanedeki uygun masaları keşfet ve yerini ayırt.</p></div>
            <div className="heading-note"><span /> Kütüphane açık <b>·</b> 08.00–22.00</div>
          </section>

          <section className="filter-bar" aria-label="Masa arama filtreleri">
            <label className="searchbox"><Icon name="search" size={17} /><input type="search" value={searchQuery} onChange={(event) => setSearchQuery(event.target.value)} placeholder="Masa, alan veya özellik ara" aria-label="Masa, alan veya özellik ara" /></label>
            <div className="divider" />
            <label className="filter-control"><Icon name="pin" size={15} /><select className="filter-select" value={area} onChange={(event) => setArea(event.target.value)} aria-label="Çalışma alanı"><option>Tüm alanlar</option><option>Sessiz Alan</option><option>Ortak Çalışma</option></select></label>
            <div className="divider" />
            <label className="filter-control"><Icon name="calendar" size={15} /><select className="filter-select" aria-label="Tarih"><option>Bugün, 12 Kas</option><option>Yarın, 13 Kas</option><option>14 Kas, Perşembe</option></select></label>
            <div className="divider" />
            <label className="filter-control"><Icon name="clock" size={15} /><select className="filter-select" aria-label="Saat"><option>14.00 – 16.00</option><option>09.00 – 11.00</option><option>11.00 – 13.00</option><option>16.00 – 18.00</option></select></label>
            <button className="filter-button">Masaları göster</button>
          </section>

          <section className="stats" aria-label="Kütüphane özeti">
            <div className="stat-card"><div><div className="stat-label">Şu an uygun</div><div className="stat-value">24 <small>/ 68 masa</small></div></div><div className="stat-icon"><Icon name="check" /></div></div>
            <div className="stat-card"><div><div className="stat-label">Doluluk oranı</div><div className="stat-value">65<small>%</small></div></div><div className="stat-icon"><Icon name="book" /></div></div>
            <div className="stat-card"><div><div className="stat-label">En sakin zaman</div><div className="stat-value">16.00 <small>sonrası</small></div></div><div className="stat-icon"><Icon name="clock" /></div></div>
          </section>

          <section className="content-grid">
            <div className="panel map-panel">
              <div className="panel-head">
                <div><div className="panel-title">Kat planı</div><div className="panel-subtitle">Masa seçmek için harita üzerindeki noktaya dokun.</div></div>
                <div className="floor-tabs" aria-label="Kat seçimi">
                  {["1. Kat", "2. Kat", "3. Kat"].map((item) => <button key={item} className={`floor-tab ${floor === item ? "active" : ""}`} onClick={() => { setFloor(item); setSelectedDesk(null); }}>{item}</button>)}
                </div>
              </div>
              <div className="map-wrap">
                <div className="map" aria-label={`${floor} masa haritası`}>
                  <div className="map-room room-a" /><div className="map-room room-b" />
                  <span className="map-zone-label label-a">SESSİZ ALAN</span><span className="map-zone-label label-b">ORTAK ÇALIŞMA</span>
                  <div className="map-side">MERDİVEN &amp; ASANSÖR</div>
                  {visibleDesks.map((desk) => <button key={desk.id} className={`desk-dot ${desk.available ? "available" : "unavailable"} ${selectedDesk?.id === desk.id ? "selected" : ""}`} style={{ left: `${desk.x}%`, top: `${desk.y}%` }} onClick={() => desk.available && setSelectedDesk(desk)} disabled={!desk.available} aria-label={`${desk.id}, ${desk.available ? "uygun" : "dolu"}`}>{desk.id}</button>)}
                </div>
                <div className="map-legend"><span className="legend-item"><i className="legend-swatch" /> Uygun</span><span className="legend-item"><i className="legend-swatch busy" /> Dolu</span><span className="legend-item"><i className="legend-swatch selected" /> Seçili</span></div>
              </div>
            </div>

            <div className="panel desk-panel">
              <div className="panel-head"><div><div className="panel-title">Uygun masalar</div><div className="panel-subtitle">Tercihine en uygun yeri seç.</div></div><span className="desk-count">{visibleDesks.filter((desk) => desk.available).length} masa</span></div>
              <div className="desk-list">
                {visibleDesks.filter((desk) => desk.available).map((desk) => <article key={desk.id} className={`desk-card ${selectedDesk?.id === desk.id ? "selected" : ""}`}>
                  <div className="desk-card-top"><div className="desk-name">Masa {desk.id}</div><span className="availability">Uygun</span></div>
                  <div className="desk-type">{desk.kind} · {desk.area}</div>
                  <div className="desk-features"><span className="feature"><Icon name="pin" size={13} /> {desk.floor}</span>{desk.window && <span className="feature">☼ Pencere kenarı</span>}{desk.outlet && <span className="feature"><Icon name="zap" size={12} /> Priz</span>}</div>
                  <div className="desk-footer"><span className="desk-area">Bugün · 14.00–16.00</span><button className="select-link" onClick={() => setSelectedDesk(desk)}>{selectedDesk?.id === desk.id ? "Seçildi ✓" : "Masayı seç →"}</button></div>
                </article>)}
                {visibleDesks.filter((desk) => desk.available).length === 0 && <div className="no-desks">Bu katta şu an uygun masa yok.</div>}
              </div>
              <div className="reservation-bar">
                <div className="reservation-copy"><strong>{selectedDesk ? `Masa ${selectedDesk.id} seçildi` : "Bir masa seçin"}</strong>{selectedDesk ? `${selectedDesk.floor} · Bugün, 14.00–16.00` : "Rezervasyon için uygun masalardan birini seçin."}</div>
                <button className="reserve-button" disabled={!selectedDesk} onClick={() => reserveDesk(selectedDesk)}>{reservedDesk === selectedDesk?.id ? "Rezerve edildi ✓" : "Masayı rezerve et"}</button>
              </div>
            </div>
          </section>
        </main>
      </div>
      {notice && <div className="notice" role="status"><span className="notice-icon"><Icon name="check" size={14} /></span>{notice}</div>}
    </div>
  );
}
