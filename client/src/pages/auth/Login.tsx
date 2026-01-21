import { useState } from 'react';
import {
    Box,
    Paper,
    Typography,
    TextField,
    Button,
    Link,
    Divider,
    InputAdornment,
    IconButton,
    useTheme,
} from '@mui/material';
import {
    Terminal,
    EmailOutlined,
    LockOutlined,
    VisibilityOutlined,
    VisibilityOffOutlined,
    Login as LoginIcon,
    Security,
    DarkMode,
    LightMode,
} from '@mui/icons-material';
import authService from '../../services/authService';

export const Login = () => {
    const theme = useTheme();
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState('');

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const data = new FormData(e.currentTarget);
        const username = data.get('username') as string;
        const password = data.get('password') as string;
        try {
            const response = await authService.login(username, password);
            console.log(response);
        } catch (error: any) {
            setError(error.response?.data?.error || 'Login failed');
        }
    };
    // const [loading, setLoading] = useState(false);

    return (
        <Box
            sx={{
                minHeight: '100vh',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                position: 'relative',
                bgcolor: 'background.default',
                color: 'text.primary',
                // Tech pattern background
                backgroundImage: theme.palette.mode === 'dark'
                    ? 'radial-gradient(circle at 2px 2px, #1e293b 1px, transparent 0)'
                    : 'radial-gradient(circle at 2px 2px, #e2e8f0 1px, transparent 0)',
                backgroundSize: '24px 24px',
                p: 2,
            }}
        >
            {/* Login Card */}
            <Paper
                elevation={0}
                sx={{
                    width: '100%',
                    maxWidth: 448,
                    borderRadius: 3, // xl
                    overflow: 'hidden',
                    border: '1px solid',
                    borderColor: 'divider',
                    boxShadow: '0 10px 25px -5px rgba(0,0,0,0.1), 0 8px 10px -6px rgba(0,0,0,0.1)',
                    bgcolor: 'background.paper',
                }}
            >
                <Box sx={{ p: { xs: 4, md: 5 }, display: 'flex', flexDirection: 'column' }}>
                    {/* Brand Header */}
                    <Box sx={{ mb: 4, textAlign: 'center' }}>
                        <Box
                            sx={{
                                display: 'inline-flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                width: 48,
                                height: 48,
                                borderRadius: 2,
                                bgcolor: 'primary.main',
                                mb: 2,
                            }}
                        >
                            <Terminal sx={{ color: 'white', fontSize: 28 }} />
                        </Box>
                        <Typography variant="h5" component="h1" fontWeight="bold" gutterBottom>
                            Vestis Inventory
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                            Полный контроль над вашей инфраструктурой
                        </Typography>
                    </Box>

                    {/* Form Content */}
                    <Box component="form" noValidate onSubmit={(e) => handleSubmit(e)} sx={{ display: 'flex', flexDirection: 'column', gap: 2.5 }}>
                        <Typography variant="body2" fontWeight={500} color="error">
                            {error}
                        </Typography>
                        {/* Email Field */}
                        <Box>
                            <Typography variant="body2" fontWeight={500} sx={{ mb: 1 }}>
                                Login
                            </Typography>
                            <TextField
                                fullWidth
                                placeholder="user"
                                type="text"
                                slotProps={{
                                    input: {
                                        startAdornment: (
                                            <InputAdornment position="start">
                                                <EmailOutlined sx={{ color: 'text.secondary' }} />
                                            </InputAdornment>
                                        ),
                                    }
                                }}
                                sx={{
                                    '& .MuiOutlinedInput-root': {
                                        borderRadius: 2,
                                    }
                                }}
                            />
                        </Box>

                        {/* Password Field */}
                        <Box>
                            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
                                <Typography variant="body2" fontWeight={500}>
                                    Password
                                </Typography>
                            </Box>
                            <TextField
                                fullWidth
                                placeholder="Enter your password"
                                type={showPassword ? 'text' : 'password'}
                                slotProps={{
                                    input: {
                                        startAdornment: (
                                            <InputAdornment position="start">
                                                <LockOutlined sx={{ color: 'text.secondary' }} />
                                            </InputAdornment>
                                        ),
                                        endAdornment: (
                                            <InputAdornment position="end">
                                                <IconButton
                                                    onClick={() => setShowPassword(!showPassword)}
                                                    edge="end"
                                                    sx={{ color: 'text.secondary' }}
                                                >
                                                    {showPassword ? <VisibilityOffOutlined /> : <VisibilityOutlined />}
                                                </IconButton>
                                            </InputAdornment>
                                        ),
                                    }
                                }}
                                sx={{
                                    '& .MuiOutlinedInput-root': {
                                        borderRadius: 2,
                                    }
                                }}
                            />
                        </Box>

                        {/* Forgot Password Link */}
                        {/* <Box sx={{ display: 'flex', justifyContent: 'flex-end' }}>
                            <Link href="#" variant="body2" fontWeight={500} underline="hover" color="primary">
                                Forgot Password?
                            </Link>
                        </Box> */}

                        {/* Login Button */}
                        <Button
                            type="submit"
                            fullWidth
                            variant="contained"
                            size="large"
                            endIcon={<LoginIcon />}
                            sx={{
                                height: 48,
                                fontWeight: 600,
                                boxShadow: 2,
                                textTransform: 'none',
                                fontSize: '1rem',
                            }}
                        >
                            Sign In
                        </Button>
                    </Box>

                    {/* Divider */}
                    <Box sx={{ position: 'relative', my: 4 }}>
                        <Divider />
                        <Box
                            sx={{
                                position: 'absolute',
                                top: '50%',
                                left: '50%',
                                transform: 'translate(-50%, -50%)',
                                bgcolor: 'background.paper',
                                px: 1,
                            }}
                        >
                            {/* <Typography variant="caption" sx={{ color: 'text.secondary', textTransform: 'uppercase' }}>
                                Secure Access
                            </Typography> */}
                        </Box>
                    </Box>

                    {/* Sign Up Link */}
                    {/* <Box sx={{ textAlign: 'center' }}>
                        <Typography variant="body2" color="text.secondary">
                            Don't have an account?{' '}
                            <Link href="#" variant="body2" fontWeight="bold" underline="hover" color="primary">
                                Sign Up
                            </Link>
                        </Typography>
                    </Box> */}
                </Box>

                {/* Card Footer (Meta Text) */}
                <Box
                    sx={{
                        px: 4,
                        py: 2,
                        bgcolor: 'action.hover',
                        borderTop: '1px solid',
                        borderColor: 'divider',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: 1,
                    }}
                >
                    <Security sx={{ fontSize: 18, color: 'text.secondary' }} />
                    <Typography variant="caption" color="text.secondary" fontWeight={500} sx={{ fontSize: '0.75rem' }}>
                        Protected by enterprise-grade 256-bit encryption.
                    </Typography>
                </Box>
            </Paper>

            {/* Sticky Bottom Footer for Additional Links */}
            <Box
                component="footer"
                sx={{
                    position: 'absolute',
                    bottom: 0,
                    width: '100%',
                    p: 3,
                    display: 'flex',
                    flexWrap: 'wrap',
                    justifyContent: 'center',
                    gap: 3,
                    opacity: 0.6,
                }}
            >
                {/* {['Privacy Policy', 'Terms of Service', 'Security Center'].map((text) => (
                    <Link key={text} href="#" variant="caption" color="text.secondary" underline="hover">
                        {text}
                    </Link>
                ))} */}
                <Typography variant="caption" color="text.secondary">
                    © 2024 Vestis.
                </Typography>
            </Box>

            {/* Theme Switcher (Visual only for now) */}
            <IconButton
                sx={{
                    position: 'fixed',
                    bottom: 24,
                    right: 24,
                    width: 40,
                    height: 40,
                    bgcolor: 'background.paper',
                    border: '1px solid',
                    borderColor: 'divider',
                    boxShadow: 3,
                    '&:hover': {
                        bgcolor: 'background.paper',
                        color: 'primary.main',
                    }
                }}
                aria-label="Toggle theme"
            >
                {theme.palette.mode === 'dark' ? <LightMode fontSize="small" /> : <DarkMode fontSize="small" />}
            </IconButton>
        </Box>
    );
};
