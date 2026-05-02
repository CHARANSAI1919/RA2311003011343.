import { ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { theme } from './style/theme';
import Dashboard from './pages/Dashboard';
import { useEffect } from 'react';
import { Log } from './utils/logger';

function App() {
  useEffect(() => {
    Log('info', 'page', 'Application mounted');
  }, []);

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Dashboard />
    </ThemeProvider>
  );
}

export default App;
