import { createTheme } from '@mui/material/styles'

export const theme = createTheme({
    palette: {
        primary: { main: '#1a1a19'},
        background: {
            default: '#f9f6ec',
            paper: '#f5f5f5'
        }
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