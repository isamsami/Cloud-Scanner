import { useState } from 'react';
import Sidebar from './components/Sidebar';
import Dashboard from './views/Dashboard';
import Resources from './views/Resources';
import Costs     from './views/Costs';
import Uptime    from './views/Uptime';

const VIEWS = {
  dashboard: Dashboard,
  resources: Resources,
  costs:     Costs,
  uptime:    Uptime,
};

export default function App() {
  const [activePage,  setActivePage]  = useState('dashboard');
  const [activeCloud, setActiveCloud] = useState('all');

  const ActiveView = VIEWS[activePage] || Dashboard;

  return (
    <div className="app-shell">
      <Sidebar
        activePage={activePage}
        onNavigate={setActivePage}
        activeCloud={activeCloud}
        onCloud={setActiveCloud}
      />
      <div className="main-area">
        <div className="page-content">
          <ActiveView activeCloud={activeCloud} />
        </div>
      </div>
    </div>
  );
}
