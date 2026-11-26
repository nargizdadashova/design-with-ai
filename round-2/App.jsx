import { useEffect, useMemo, useState } from "react";
import "./styles.css";

const DIALS = { neutral: "warm", accent: "amber", shape: "soft", density: "compact" };
const FLOORS = [
  { id: "Zemin", label: "Zemin", code: "Z", note: "Giriş katı · bireysel çalışma" },
  { id: "1. Kat", label: "1. kat", code: "A", note: "Bireysel çalışma alanı" },
  { id: "2. Kat", label: "2. kat", code: "S", note: "Sessiz çalışma katı" },
  { id: "Grup odaları", label: "Grup odaları", code: "G", note: "Grup çalışma alanı · 4 kişilik masalar" },
];
const TIME_SLOTS = ["09:00–11:00", "11:00–13:00", "13:00–15:00", "15:00–17:00", "17:00–19:00", "19:00–21:00", "21:00–23:00"];
const STATUS_LABEL = { available: "Boş", occupied: "Dolu", reserved: "Rezerve" };

function makeDesks(floor, slot = TIME_SLOTS[0]) {
  const floorIndex = FLOORS.findIndex((item) => item.id === floor.id);
  const slotIndex = TIME_SLOTS.indexOf(slot);
  return Array.from({ length: 48 }, (_, index) => {
    const cycle = (index * 7 + slotIndex * 3 + floorIndex * 5) % 13;
    const status = cycle < 2 ? "reserved" : cycle < 5 ? "occupied" : "available";
    return {
      id: `${floor.code}-${String(index + 1).padStart(2, "0")}`,
      status,
      outlet: index % 3 !== 1,
      window: index < 8 || index > 39,
      lamp: index % 2 === 0,
      quiet: floor.id === "2. Kat",
      kind: floor.id === "Grup odaları" ? "4 kişilik grup masası" : "Bireysel masa",
    };
  });
}

function Icon({ name }) {
  const paths = {
    book: <><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v17H6.5A2.5 2.5 0 0 1 4 17.5z" /><path d="M4 17.5A2.5 2.5 0 0 1 6.5 15H20M8 7h8" /></>,
    map: <><path d="m3 6 6-3 6 3 6-3v15l-6 3-6-3-6 3z" /><path d="M9 3v15m6-12v15" /></>,
    calendar: <><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M16 3v4M8 3v4M3 11h18" /></>,
    clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
    pin: <><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2" /></>,
    plug: <><path d="M12 22v-5m-5-7V3m10 7V3M5 10h14v2a7 7 0 0 1-14 0z" /></>,
    check: <path d="m5 12 4 4L19 6" />,
    close: <><path d="m6 6 12 12M18 6 6 18" /></>,
    sun: <><circle cx="12" cy="12" r="4" /><path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" /></>,
    moon: <path d="M20.9 13A9 9 0 0 1 11 3.1 9 9 0 1 0 20.9 13Z" />,
    arrow: <><path d="M5 12h14m-6-6 6 6-6 6" /></>,
    users: <><path d="M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2m6-10a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm10 10v-2a4 4 0 0 0-3-3.87m-1-11.13a4 4 0 0 1 0 7.75" /></>,
  };
  return <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>;
}

function App() {
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme || "light");
  const [page, setPage] = useState("find");
  const [floorId, setFloorId] = useState("2. Kat");
  const [timeSlot, setTimeSlot] = useState("13:00–15:00");
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [selectedDeskId, setSelectedDeskId] = useState("S-02");
  const [bookings, setBookings] = useState([]);
  const [formError, setFormError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    Object.assign(document.documentElement.dataset, DIALS);
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  const floor = FLOORS.find((item) => item.id === floorId);
  const desks = useMemo(() => makeDesks(floor, timeSlot), [floor, timeSlot]);
  const floorBookings = bookings.filter((booking) => booking.floor === floorId);
  const seats = desks.map((desk) => floorBookings.some((booking) => booking.deskId === desk.id && booking.timeSlot === timeSlot)
    ? { ...desk, status: "reserved", ownBooking: true }
    : desk);
  const filteredDesks = seats.filter((desk) => {
    const normalizedQuery = query.trim().toLocaleLowerCase("tr");
    const matchesText = !normalizedQuery || `${desk.id} ${desk.kind} ${desk.outlet ? "priz" : ""} ${desk.window ? "pencere" : ""} ${desk.lamp ? "lamba" : ""} ${desk.quiet ? "sessiz" : ""}`.toLocaleLowerCase("tr").includes(normalizedQuery);
    const matchesStatus = statusFilter === "all" || desk.status === statusFilter;
    return matchesText && matchesStatus;
  });
  const selectedDesk = filteredDesks.find((desk) => desk.id === selectedDeskId) || null;
  const availableCount = seats.filter((desk) => desk.status === "available").length;
  const buildingSeats = FLOORS.flatMap((item) => makeDesks(item, timeSlot).map((desk) => bookings.some((booking) => booking.floor === item.id && booking.deskId === desk.id && booking.timeSlot === timeSlot)
    ? { ...desk, status: "reserved" }
    : desk));
  const buildingAvailable = buildingSeats.filter((desk) => desk.status === "available").length;
  const occupancy = Math.round(((buildingSeats.length - buildingAvailable) / buildingSeats.length) * 100);
  const peopleEstimate = buildingSeats.filter((desk) => desk.status === "occupied").length;
  const today = new Intl.DateTimeFormat("tr-TR", { weekday: "long", day: "numeric", month: "long" }).format(new Date());

  function chooseFloor(nextFloor) {
    setFloorId(nextFloor);
    setSelectedDeskId(null);
    setFormError("");
    setSuccess("");
  }

  function chooseTime(event) {
    setTimeSlot(event.target.value);
    setFormError("");
    setSuccess("");
  }

  function reserveSelectedDesk() {
    if (!selectedDesk) {
      setFormError("Önce kat planından bir masa seçin.");
      return;
    }
    if (selectedDesk.status !== "available") {
      setFormError(`${selectedDesk.id} bu saat aralığında ${STATUS_LABEL[selectedDesk.status].toLocaleLowerCase("tr")} görünüyor. Başka bir masa seçin.`);
      setSuccess("");
      return;
    }
    setBookings((current) => [...current, {
      id: `${Date.now()}-${selectedDesk.id}`,
      deskId: selectedDesk.id,
      floor: floorId,
      timeSlot,
      date: today,
    }]);
    setFormError("");
    setSuccess(`${selectedDesk.id} numaralı masa ${timeSlot} için rezerve edildi.`);
  }

  function cancelBooking(id) {
    setBookings((current) => current.filter((booking) => booking.id !== id));
  }

  function renderFindPage() {
    return <>
      <header className="page-heading">
        <div>
          <div className="eyebrow">{today}</div>
          <h1>Boş masa bul</h1>
          <p>Yola çıkmadan önce kütüphanedeki uygun yerleri gör.</p>
        </div>
        <div className="open-state"><span className="live-dot" /> Kütüphane açık <span className="muted">· 08.00–23.00</span></div>
      </header>

      <section className="summary-grid" aria-label="Kütüphane doluluk özeti">
        <article className="summary-tile">
          <div className="tile-label">Bu katta boş masa</div>
          <div className="tile-value num">{availableCount}<span> / {seats.length}</span></div>
          <div className="tile-foot"><span className="status-dot available-dot" /> {floor.label} · {timeSlot}</div>
        </article>
        <article className="summary-tile">
          <div className="tile-label">Kütüphane doluluğu</div>
          <div className="tile-value num">{occupancy}<span>%</span></div>
          <div className="meter" role="img" aria-label={`Doluluk yüzde ${occupancy}`}><span style={{ width: `${occupancy}%` }} /></div>
          <div className="tile-foot">{peopleEstimate} kişi tahmini · örnek veri</div>
        </article>
        <article className="summary-tile">
          <div className="tile-label">En sakin zaman tahmini</div>
          <div className="tile-value">20.00<span> sonrası</span></div>
          <div className="tile-foot"><Icon name="clock" /> Genellikle daha fazla yer bulunur</div>
        </article>
      </section>

      <section className="search-panel" aria-label="Masa arama">
        <label className="field search-field">
          <span>Masa veya özellik ara</span>
          <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Örn. S-12, priz, pencere" />
        </label>
        <label className="field">
          <span>Saat aralığı</span>
          <select value={timeSlot} onChange={chooseTime}>{TIME_SLOTS.map((slot) => <option key={slot}>{slot}</option>)}</select>
        </label>
        <label className="field status-field">
          <span>Durum</span>
          <select value={statusFilter} onChange={(event) => setStatusFilter(event.target.value)}>
            <option value="all">Tüm masalar</option>
            <option value="available">Boş</option>
            <option value="occupied">Dolu</option>
            <option value="reserved">Rezerve</option>
          </select>
        </label>
      </section>

      <section className="workspace">
        <div className="panel map-panel">
          <div className="panel-heading">
            <div>
              <h2>Kat planı</h2>
              <p>{floor.note} <span className="sample-note">· Örnek doluluk verisi</span></p>
            </div>
            <span className="result-count">{filteredDesks.length} / {seats.length} masa</span>
          </div>
          <div className="floor-tabs" aria-label="Kat seçimi">
            {FLOORS.map((item) => {
              const free = makeDesks(item, timeSlot).filter((desk) => desk.status === "available" && !bookings.some((booking) => booking.floor === item.id && booking.deskId === desk.id && booking.timeSlot === timeSlot)).length;
              return <button key={item.id} className={`floor-tab ${floorId === item.id ? "is-current" : ""}`} aria-pressed={floorId === item.id} onClick={() => chooseFloor(item.id)}>
                <span>{item.label}</span><small>{free} boş</small>
              </button>;
            })}
          </div>
          <div className="legend" aria-label="Masa durumları">
            <span><i className="legend-mark free-mark" /> Boş</span>
            <span><i className="legend-mark occupied-mark" /> Dolu</span>
            <span><i className="legend-mark reserved-mark" /> Rezerve</span>
            <span><Icon name="plug" /> Prizli</span>
          </div>
          {filteredDesks.length > 0 ? <div className="desk-grid" aria-label={`${floor.label} masa planı`}>
            {filteredDesks.map((desk) => <button key={desk.id} className={`desk ${desk.status} ${selectedDeskId === desk.id ? "selected" : ""}`} aria-pressed={selectedDeskId === desk.id}             aria-label={`${desk.id}, ${STATUS_LABEL[desk.status]}${desk.outlet ? ", prizli" : ""}${desk.lamp ? ", lambalı" : ""}${desk.quiet ? ", sessiz alan" : ""}`} onClick={() => { setSelectedDeskId(desk.id); setFormError(""); setSuccess(""); }}>
              <span className="desk-number">{desk.id}</span>
              <span className="desk-status"><i className="status-dot" />{STATUS_LABEL[desk.status]}</span>
              {desk.outlet && <span className="desk-plug" title="Prizli"><Icon name="plug" /></span>}
            </button>)}
          </div> : <div className="empty-state"><Icon name="map" /><strong>Eşleşen masa yok</strong><span>Arama veya durum filtresini değiştirip tekrar deneyin.</span><button className="btn ghost" onClick={() => { setQuery(""); setStatusFilter("all"); }}>Filtreleri temizle</button></div>}
          <div className="panel-foot"><span>Masaya tıklayarak uygunluk ve özelliklerini görüntüle.</span><span>{floorId === "2. Kat" ? "Sessiz alan" : floorId === "Grup odaları" ? "4 kişilik odalar" : "Bireysel çalışma"}</span></div>
        </div>

        <aside className="panel detail-panel" aria-label="Seçili masa detayları">
          <div className="panel-heading">
            <div><h2>Masa detayları</h2><p>{selectedDesk ? "Seçtiğin yerin uygunluk bilgisi" : "Bir masa seçerek detayları gör"}</p></div>
            {selectedDesk && <span className={`chip ${selectedDesk.status === "available" ? "positive" : ""}`}><i className="status-dot" />{STATUS_LABEL[selectedDesk.status]}</span>}
          </div>
          {selectedDesk ? <>
            <div className="detail-title">
              <div className="desk-code">{selectedDesk.id}</div>
              <div><strong>{selectedDesk.kind}</strong><span>{floor.label} · {floor.note}</span></div>
            </div>
            <div className="feature-list">
              <div className="feature-row"><Icon name="plug" /><span>Elektrik prizi</span><strong>{selectedDesk.outlet ? "Var" : "Yok"}</strong></div>
              <div className="feature-row"><Icon name="sun" /><span>Pencere kenarı</span><strong>{selectedDesk.window ? "Evet" : "Hayır"}</strong></div>
              <div className="feature-row"><Icon name="sun" /><span>Masa lambası</span><strong>{selectedDesk.lamp ? "Var" : "Yok"}</strong></div>
              <div className="feature-row"><Icon name="book" /><span>Çalışma alanı</span><strong>{selectedDesk.quiet ? "Sessiz" : "Bireysel"}</strong></div>
            </div>
            <div className="availability-block">
              <div className="subheading">Bugünkü uygunluk</div>
              <div className="availability-list">
                {TIME_SLOTS.map((slot) => {
                  const deskAtSlot = makeDesks(floor, slot).find((desk) => desk.id === selectedDesk.id);
                  const isBooked = bookings.some((booking) => booking.floor === floorId && booking.deskId === selectedDesk.id && booking.timeSlot === slot);
                  const status = isBooked ? "reserved" : deskAtSlot.status;
                  return <div key={slot} className="availability-row"><span>{slot}</span><span className={status === "available" ? "availability-free" : "availability-busy"}><i className="status-dot" />{STATUS_LABEL[status]}</span></div>;
                })}
              </div>
            </div>
            <div className="booking-form">
              <label className="field">
                <span>Rezerve edilecek saat</span>
                <select value={timeSlot} onChange={chooseTime}>{TIME_SLOTS.map((slot) => <option key={slot}>{slot}</option>)}</select>
              </label>
              {formError && <p className="form-message error" role="alert">{formError}</p>}
              {success && <p className="form-message success" role="status"><Icon name="check" />{success}</p>}
              <button className="btn primary reserve-button" onClick={reserveSelectedDesk}>Masayı rezerve et <Icon name="arrow" /></button>
            </div>
          </> : <div className="empty-detail"><Icon name="pin" /><strong>Henüz masa seçilmedi</strong><span>Kat planındaki bir masaya tıkla. Boş, dolu ve rezerve durumlarını ayrıntılı gör.</span><button className="btn primary reserve-button" disabled>Masayı rezerve et <Icon name="arrow" /></button></div>}
        </aside>
      </section>
    </>;
  }

  function renderBookingsPage() {
    return <section className="list-page">
      <header className="page-heading">
        <div><div className="eyebrow">Kişisel alan</div><h1>Rezervasyonlarım</h1><p>Ayırdığın çalışma yerlerini buradan takip edebilirsin.</p></div>
        <button className="btn primary" onClick={() => setPage("find")}>Masa bul <Icon name="arrow" /></button>
      </header>
      <div className="panel booking-list-panel">
        <div className="panel-heading"><div><h2>Yaklaşan rezervasyonlar</h2><p>{bookings.length} kayıt</p></div></div>
        {bookings.length ? <div className="booking-list">
          {bookings.map((booking) => <div className="booking-row" key={booking.id}>
            <div className="booking-date"><Icon name="calendar" /><span>{booking.date}</span></div>
            <div className="booking-main"><strong>{booking.deskId} <span>·</span> {booking.floor}</strong><span>{booking.timeSlot} · Bireysel çalışma</span></div>
            <span className="chip positive"><i className="status-dot" />Onaylandı</span>
            <button className="btn ghost cancel-button" onClick={() => cancelBooking(booking.id)}>İptal et</button>
          </div>)}
        </div> : <div className="empty-state booking-empty"><Icon name="calendar" /><strong>Henüz rezervasyonun yok</strong><span>Boş masaları görüntüleyip sana uygun bir saat aralığı ayırabilirsin.</span><button className="btn ghost" onClick={() => setPage("find")}>Uygun masa bul <Icon name="arrow" /></button></div>}
      </div>
    </section>;
  }

  function renderInfoPage() {
    return <section className="list-page">
      <header className="page-heading"><div><div className="eyebrow">Kütüphane rehberi</div><h1>Çalışma alanları</h1><p>Doğru alanı seç, kütüphanedeki zamanını planla.</p></div><button className="btn primary" onClick={() => setPage("find")}>Masa bul <Icon name="arrow" /></button></header>
      <div className="info-grid">
        {FLOORS.map((item) => <article className="panel info-row" key={item.id}>
          <div className="info-icon"><Icon name={item.id === "Grup odaları" ? "users" : "map"} /></div>
          <div><h2>{item.label}</h2><p>{item.note}</p><span className="muted">{makeDesks(item, timeSlot).filter((desk) => desk.status === "available").length} masa şu an uygun (örnek veri)</span></div>
          <button className="btn ghost" onClick={() => { chooseFloor(item.id); setPage("find"); }}>Masaları gör <Icon name="arrow" /></button>
        </article>)}
      </div>
      <div className="panel hours-panel"><div className="panel-heading"><div><h2>Kütüphane saatleri</h2><p>Sınav döneminde çalışma alanları her gün açık.</p></div></div><div className="hours-row"><span>Her gün</span><strong>08.00–23.00</strong></div><p className="info-note">Masa uygunlukları örnek görünümde gösterilir. Rezervasyon yaptıktan sonra yerini “Rezervasyonlarım” bölümünden iptal edebilirsin.</p></div>
    </section>;
  }

  const navItems = [
    { id: "find", label: "Masa bul", icon: "map" },
    { id: "bookings", label: "Rezervasyonlarım", icon: "calendar", count: bookings.length },
    { id: "info", label: "Çalışma alanları", icon: "book" },
  ];

  return <div className="app-shell">
    <header className="topbar">
      <a className="brand" href="#masa-bul" onClick={(event) => { event.preventDefault(); setPage("find"); }}>
        <span className="brand-mark"><Icon name="book" /></span>
        <span><strong>Kütüphane</strong><small>Çalışma alanı</small></span>
      </a>
      <div className="topbar-right">
        <span className="campus-label"><Icon name="pin" /> Merkez kampüs</span>
        <button className="theme-toggle btn ghost" aria-label={theme === "light" ? "Koyu temaya geç" : "Açık temaya geç"} title={theme === "light" ? "Koyu tema" : "Açık tema"} onClick={() => setTheme(theme === "light" ? "dark" : "light")}><Icon name={theme === "light" ? "moon" : "sun"} /></button>
        <span className="user-name">Seyida</span>
      </div>
    </header>
    <div className="app-body">
      <aside className="sidebar">
        <div className="side-label">ÇALIŞMA ALANI</div>
        <nav className="nav-list" aria-label="Ana menü">
          {navItems.map((item) => <button key={item.id} className={`nav-item ${page === item.id ? "active" : ""}`} aria-current={page === item.id ? "page" : undefined} onClick={() => setPage(item.id)}>
            <Icon name={item.icon} /><span>{item.label}</span>{item.count > 0 && <span className="nav-count">{item.count}</span>}
          </button>)}
        </nav>
        <div className="sidebar-foot">
          <div className="sidebar-status"><span className="live-dot" /><div><strong>Şu an açık</strong><span>Her gün · 08.00–23.00</span></div></div>
          <p>Rezervasyon saatinde masanda olmayı unutma.</p>
        </div>
      </aside>
      <main className="main-content">
        {page === "find" ? renderFindPage() : page === "bookings" ? renderBookingsPage() : renderInfoPage()}
      </main>
    </div>
  </div>;
}

export default App;
