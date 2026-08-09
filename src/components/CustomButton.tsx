import { Button } from '@mui/material';

const CustomButton = ({
    title,
    variant,
    onClick,
    fullWidth,
    disabled,
    type,
    colors,
    sx
}: any) => {
    return (
        <Button
            type={type}
            variant={variant}
            onClick={onClick}
            fullWidth={fullWidth}
            disabled={disabled}
            color={colors}
            sx={sx}
        >{title}</Button>
    )
};

export default CustomButton;