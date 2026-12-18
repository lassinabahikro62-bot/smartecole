
import React, { useState } from "react";
import {
  GraduationCap, LayoutDashboard, BookOpen,
  BrainCircuit, Camera, Trophy, CalendarDays,
  UserRound, Settings, Bell, Search, Moon,
  Sun, Menu, X, ArrowRight, Play, Target,
  TrendingUp, Clock, ChevronRight
} from "lucide-react";

const courses = [
  { name: "Mathématiques", grade: "Seconde C", icon: "∑", color: "green", progress: 65 },
  { name: "Physique-Chimie", grade: "Seconde C", icon: "⚛", color: "blue", progress: 42 },
  { name: "Français", grade: "Seconde C", icon: "Aa", color: "orange", progress: 80 },
  { name: "Anglais", grade: "Seconde C", icon: "EN", color: "purple", progress: 30 }
];

const navigation = [
  { name: "Tableau de bord", icon: LayoutDashboard },
  { name: "Mes cours", icon: BookOpen },
  { name: "Professeur IA", icon: BrainCircuit },
  { name: "Snap exercice", icon: Camera },
  { name: "Examens et quiz", icon: Trophy },
  { name: "Planning", icon: CalendarDays },
  { name: "Mon profil", icon: UserRound }
];

export default function App() {
  const [dark, setDark] = useState(false);
  const [active, setActive] = useState("Tableau de bord");
  const [mobileMenu, setMobileMenu] = useState(false);
  const [search, setSearch] = useState("");
  const [selectedCourse, setSelectedCourse] = useState(null);

  const filteredCourses = courses.filter(course =>
    course.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className={dark ? "app dark" : "app"}>
      <aside className={mobileMenu ? "sidebar open" : "sidebar"}>
        <div className="brand">
          <div className="brand-icon"><GraduationCap size={27}/></div>
          <div><strong>SMARTÉCOLE</strong><small>LEARNING PLATFORM</small></div>
          <button className="close-menu" onClick={() => setMobileMenu(false)}><X/></button>
        </div>

        <div className="nav-label">MENU PRINCIPAL</div>
        {navigation.map(item => (
          <button
            key={item.name}
            className={active === item.name ? "nav-item active" : "nav-item"}
            onClick={() => {
              setActive(item.name);
              setMobileMenu(false);
              setSelectedCourse(null);
            }}
          >
            <item.icon size={19}/>
            <span>{item.name}</span>
            {active === item.name && <span className="nav-dot"/>}
          </button>
        ))}

        <div className="sidebar-bottom">
          <div className="help-card">
            <BrainCircuit size={25}/>
            <strong>Besoin d'aide ?</strong>
            <p>Ton apprentissage mérite le meilleur.</p>
            <button onClick={() => setActive("Professeur IA")}>Découvrir <ArrowRight size={15}/></button>
          </div>
          <div className="sidebar-footer">SMARTÉCOLE © 2026</div>
        </div>
      </aside>

      {mobileMenu && <div className="overlay" onClick={() => setMobileMenu(false)}/>}

      <main className="main">
        <header className="topbar">
          <button className="mobile-toggle" onClick={() => setMobileMenu(true)}><Menu/></button>
          <div className="breadcrumb">SMARTÉCOLE <ChevronRight size={14}/> <strong>{active}</strong></div>
          <div className="top-actions">
            <button className="icon-button" onClick={() => setDark(!dark)} aria-label="Changer le thème">
              {dark ? <Sun/> : <Moon/>}
            </button>
            <button className="icon-button" aria-label="Notifications" onClick={() => setActive("Notifications")}><Bell/></button>
            <div className="avatar">É</div>
          </div>
        </header>

        <section className="content">
          {active === "Tableau de bord" ? (
            <>
              <div className="welcome">
                <div>
                  <span className="eyebrow">TON ESPACE D'APPRENTISSAGE</span>
                  <h1>Bienvenue sur SMARTÉCOLE 👋</h1>
                  <p>Chaque leçon te rapproche de tes objectifs.</p>
                </div>
                <div className="date-pill"><CalendarDays size={17}/> Ton espace scolaire</div>
              </div>

              <div className="hero">
                <div className="hero-content">
                  <span className="hero-tag">APPRENDS INTELLIGEMMENT</span>
                  <h2>Construis ton avenir,<br/>une leçon à la fois.</h2>
                  <p>Découvre tes cours, entraîne-toi et progresse à ton rythme.</p>
                  <button className="hero-button" onClick={() => setActive("Mes cours")}>
                    Explorer les cours <ArrowRight size={17}/>
                  </button>
                </div>
                <div className="hero-art"><GraduationCap size={110}/></div>
              </div>

              <div className="section-heading">
                <div><h2>Ton espace scolaire</h2><p>Retrouve tes outils d'apprentissage.</p></div>
              </div>

              <div className="stats-grid">
                <div className="stat-card"><div className="stat-icon green"><BookOpen/></div><span>Bibliothèque</span><strong>Mes cours</strong><small>Leçons et matières</small></div>
                <div className="stat-card"><div className="stat-icon blue"><BrainCircuit/></div><span>Intelligence artificielle</span><strong>Professeur IA</strong><small>Assistant pédagogique</small></div>
                <div className="stat-card"><div className="stat-icon orange"><Camera/></div><span>Résolution</span><strong>Snap exercice</strong><small>Comprendre les problèmes</small></div>
                <div className="stat-card"><div className="stat-icon purple"><Trophy/></div><span>Entraînement</span><strong>Quiz et défis</strong><small>Teste tes connaissances</small></div>
              </div>

              <div className="section-heading course-heading">
                <div><h2>Découvrir les cours</h2><p>Explore les matières disponibles.</p></div>
                <button className="text-button" onClick={() => setActive("Mes cours")}>Tout voir <ArrowRight size={16}/></button>
              </div>

              <div className="course-grid">
                {courses.slice(0, 3).map(course => (
                  <CourseCard key={course.name} course={course} onClick={() => {setSelectedCourse(course); setActive("Mes cours");}}/>
                ))}
              </div>
            </>
          ) : (
            <>
              <div className="welcome">
                <div><span className="eyebrow">SMARTÉCOLE</span><h1>{selectedCourse?.name || active}</h1><p>Bienvenue dans ton espace d'apprentissage.</p></div>
              </div>

              {active === "Mes cours" ? (
                <>
                  <input className="search-input" placeholder="Rechercher une matière..." value={search} onChange={e => setSearch(e.target.value)}/>
                  <div className="course-grid">
                    {filteredCourses.map(course => <CourseCard key={course.name} course={course} onClick={() => setSelectedCourse(course)}/>)}
                  </div>
                  {selectedCourse && <div className="notice"><BookOpen/><div><strong>{selectedCourse.name}</strong><p>Les leçons de cette matière seront disponibles après leur publication.</p></div></div>}
                </>
              ) : (
                <div className="coming-card">
                  <div className="coming-icon"><BrainCircuit size={38}/></div>
                  <h2>{active}</h2>
                  <p>Ce module est prévu dans notre développement. Nous allons bientôt le rendre fonctionnel.</p>
                  <button className="primary-button" onClick={() => setActive("Tableau de bord")}>Retour à l'accueil <ArrowRight size={17}/></button>
                </div>
              )}
            </>
          )}
        </section>
      </main>
    </div>
  );
}

function CourseCard({course, onClick}) {
  return (
    <button className="course-card" onClick={onClick}>
      <div className={"course-symbol " + course.color}>{course.icon}</div>
      <span className="course-grade">{course.grade}</span>
      <h3>{course.name}</h3>
      <div className="progress-label"><span>Progression de démonstration</span><strong>{course.progress}%</strong></div>
      <div className="progress-track"><div style={{width: course.progress + "%"}}/></div>
      <div className="course-link">Explorer la matière <ArrowRight size={16}/></div>
    </button>
  );
}
