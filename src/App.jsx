import { useState } from 'react';
import './App.css';
import AboutMe from './components/aboutMe';
import Foot from './components/foot';
import Intro from './components/intro';
import ProfileCard from './components/profileCard';
import TopNav from './components/topNav';
import ProjectsSection from './components/projectSection';
import n from './assets/n.jpg';
/* ThemeToggleButton removed - not used */

function App() {
  const [dark, setDark] = useState(true);
  const toggle = () => setDark(d => !d);

  const projects = [
    { id: 1, title: 'Project A', description: 'A small demo project.', tech: ['React', 'Vite'], live: '#', featured: true },
    { id: 2, title: 'Project B', description: 'Another project.', tech: ['JavaScript'], live: '#' }
  ];

  return (
    <div className="app" data-theme={dark ? 'dark' : 'light'}>
      <TopNav onToggleTheme={toggle} dark={dark} />
      <main className="container">
        <Intro name="Nasrin" welcome="Frontend developer & designer" />

        <div className="two-col" style={{marginTop:18}}>
          <ProfileCard photo={n} role="Frontend Developer" bio="Building accessible web apps." />
          <AboutMe learning="Currently learning TypeScript, testing, and design systems." />
        </div>

        <ProjectsSection projects={projects} />
      </main>

      <Foot />
    </div>
  );
}

export default App;








export default App;
