import { createTheme } from '@mui/material/styles'

export const theme = createTheme({
    palette: {
        mode: 'light',
        primary: { 
            main: '#1b1c1b' ,
            contrastText: '#f0f0eb'
        },
        secondary: {
            main: '#335648',
            contrastText: '#FFFFFF'
        },
        background: {
            default: '#ededed',
            paper: '#f5f5f5'
        },
        text: {
            primary: '#292C29',
            secondary: '#585858'
        },
        divider: '#5f5f5f'
    },
    typography: {
        fontFamily: 'system-ui, sans-serif'
    },
    shape: {
        borderRadius: 3
    },
    components: {
        MuiButton: {
            defaultProps: {
                disableElevation: true
            },
            styleOverrides: {
                root: {
                    textTransform: 'none'
                }
            }
        }
    }
});