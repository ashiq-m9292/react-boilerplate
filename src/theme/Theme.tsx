import { createTheme } from "@mui/material/styles";
import { COLORS } from "./Colors";

const theme = createTheme({
    palette: {
        mode: "light",

        primary: {
            main: COLORS.PRIMARY,
        },

        secondary: {
            main: COLORS.SECONDARY,
        },

        success: {
            main: COLORS.SUCCESS,
        },

        error: {
            main: COLORS.ERROR,
        },

        warning: {
            main: COLORS.WARNING,
        },

        info: {
            main: COLORS.INFO,
        },

        background: {
            default: COLORS.BACKGROUND,
            paper: COLORS.PAPER,
        },

        text: {
            primary: COLORS.TEXT_PRIMARY,
            secondary: COLORS.TEXT_SECONDARY,
        },
    },

    typography: {
        fontFamily: "Roboto, sans-serif",
    },

    shape: {
        borderRadius: 10,
    },
});

export default theme;