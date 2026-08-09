import { TextField } from '@mui/material';

const CustomField = ({
    label,
    placeholder,
    variant,
    fullWidth,
    sx,
    margin,
    value,
    onChange,
    type,
    error,
    helperText
}: any) => {
    return (
        <TextField
            label={label}
            placeholder={placeholder}
            variant={variant}
            fullWidth={fullWidth}
            sx={sx}
            margin={margin}
            value={value}
            onChange={onChange}
            type={type}
            error={error}
            helperText={helperText}
        />
    );
}

export default CustomField