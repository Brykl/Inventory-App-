import { createTheme } from '@mui/material/styles';

export const theme = createTheme({
    palette: {
        mode: 'light',
        primary: {
            main: '#137fec',
        },
        background: {
            default: '#f6f7f8',
            paper: '#ffffff',
        },
        text: {
            primary: '#0d141b',
            secondary: '#64748b', // slate-500
        },
    },
    typography: {
        fontFamily: '"Inter", "Helvetica", "Arial", sans-serif',
        h1: { fontWeight: 700 },
        h2: { fontWeight: 700 },
        h3: { fontWeight: 700 },
        h4: { fontWeight: 700 },
        h5: { fontWeight: 600 },
        h6: { fontWeight: 600 },
    },
    components: {
        MuiButton: {
            styleOverrides: {
                root: {
                    textTransform: 'none',
                    borderRadius: '0.5rem', // rounded-lg
                },
            },
        },
        MuiCard: {
            styleOverrides: {
                root: {
                    borderRadius: '0.75rem', // rounded-xl
                    boxShadow: '0 1px 2px 0 rgb(0 0 0 / 0.05)', // shadow-sm
                },
            },
        },
        MuiPaper: {
            styleOverrides: {
                rounded: {
                    borderRadius: '0.75rem',
                },
            },
        },
    },
});
