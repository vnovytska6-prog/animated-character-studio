import { createContext, useContext, useMemo, useState } from 'react';
import { ThemeProvider, createTheme, CssBaseline } from '@mui/material';

const ThemeContext = createContext(null);

export const StudioThemeProvider = ({ children }) => {
  const [mode, setMode] = useState(
    () => localStorage.getItem('studioTheme') || 'dark'
  );

  const toggleTheme = () => {
    setMode((current) => {
      const next = current === 'dark' ? 'light' : 'dark';
      localStorage.setItem('studioTheme', next);
      return next;
    });
  };

  const theme = useMemo(() => createTheme({
    palette: {
      mode,
      primary: {
        main: mode === 'dark' ? '#b77be8' : '#7b1fa2'
      },
      background: {
        default: mode === 'dark' ? '#12111b' : '#faf7fc',
        paper: mode === 'dark' ? '#24202f' : '#ffffff'
      },
      text: {
        primary: mode === 'dark' ? '#f5ecfb' : '#21182b',
        secondary: mode === 'dark' ? '#c2b3d0' : '#675b70'
      }
    },
    shape: {
      borderRadius: 12
    },
    components: {
      MuiPaper: {
        styleOverrides: {
          root: {
            backgroundImage: 'none'
          }
        }
      }
    }
  }), [mode]);

  return (
    <ThemeContext.Provider value={{ mode, toggleTheme }}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        {children}
      </ThemeProvider>
    </ThemeContext.Provider>
  );
};

export const useStudioTheme = () => useContext(ThemeContext);