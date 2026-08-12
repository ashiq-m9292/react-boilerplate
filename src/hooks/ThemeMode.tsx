import { useSelector } from 'react-redux';
import { lightTheme, darkTheme } from '../theme/Theme';


const themeMode = () => {
    const { isDark } = useSelector((state: any) => state.DARK);
    const theme = isDark ? darkTheme : lightTheme;
    return theme;
}

export default themeMode;
