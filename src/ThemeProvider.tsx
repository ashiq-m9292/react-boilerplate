import React from 'react';
import { ThemeProvider as MUIThemeProvider } from '@mui/material/styles';
import { lightTheme, darkTheme } from './theme/Theme';
import { useDispatch, useSelector } from 'react-redux';
import { CssBaseline } from '@mui/material';
import { getDarkMode } from './redux/action/DarkAction';

const ThemeProvider = ({ children }: any) => {
    const { isDark } = useSelector((state: any) => state.DARK);
    const dispatch = useDispatch<any>();

    React.useEffect(() => {
        dispatch(getDarkMode());
    }, [dispatch]);

    return (
        <MUIThemeProvider theme={isDark ? darkTheme : lightTheme}>
            <CssBaseline />
            {children}
        </MUIThemeProvider>
    );
}

export default ThemeProvider;
