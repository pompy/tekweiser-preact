import { LocationProvider, Router, Route } from 'preact-iso';
import { Home } from './pages/Home';
import { About } from './pages/About';
import { Layout } from './components/Layout';
import { Services } from './pages/Services';
import { Technology } from './pages/Technology';
import { Portfolio } from './pages/Portfolio';
import { Blog } from './pages/Blog';
import { Contact } from './pages/Contact';

export function App() {
  return (
    <LocationProvider>
      <Layout>
        <Router>
          <Route path="/" component={Home} />
          <Route path="/about-us" component={About} />
          <Route path="/services" component={Services} />
          <Route path="/technology" component={Technology} />
          <Route path="/portfolio" component={Portfolio} />
          <Route path="/blog" component={Blog} />
          <Route path="/contact" component={Contact} />
        </Router>
      </Layout>
    </LocationProvider>
  );
}