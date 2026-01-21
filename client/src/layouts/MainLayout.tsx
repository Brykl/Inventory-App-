import { Outlet } from 'react-router-dom';
import { Box, Drawer, List, ListItem, ListItemButton, ListItemIcon, ListItemText, Typography, Avatar, AppBar, Toolbar, IconButton, InputBase, Badge, Button } from '@mui/material';
import {
    Inventory2,
    Dashboard as DashboardIcon,
    Devices,
    Badge as BadgeIcon,
    Place,
    Settings,
    Search as SearchIcon,
    Notifications,
    Add
} from '@mui/icons-material';
import { styled, alpha } from '@mui/material/styles';

const drawerWidth = 256;

const Search = styled('div')(({ theme }) => ({
    position: 'relative',
    borderRadius: theme.shape.borderRadius,
    backgroundColor: theme.palette.grey[100],
    '&:hover': {
        backgroundColor: theme.palette.grey[200],
    },
    marginRight: theme.spacing(2),
    marginLeft: 0,
    width: '100%',
    maxWidth: '400px',
    display: 'flex',
    alignItems: 'center',
    paddingLeft: theme.spacing(1),
    paddingRight: theme.spacing(1),
}));

const SearchIconWrapper = styled('div')(({ theme }) => ({
    padding: theme.spacing(0, 1),
    height: '100%',
    position: 'absolute',
    pointerEvents: 'none',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: theme.palette.text.secondary,
}));

const StyledInputBase = styled(InputBase)(({ theme }) => ({
    color: 'inherit',
    width: '100%',
    '& .MuiInputBase-input': {
        padding: theme.spacing(1, 1, 1, 0),
        paddingLeft: `calc(1em + ${theme.spacing(3)})`,
        transition: theme.transitions.create('width'),
        width: '100%',
    },
}));

export const MainLayout = () => {
    return (
        <Box sx={{ display: 'flex', minHeight: '100vh', bgcolor: 'background.default' }}>
            {/* Sidebar */}
            <Drawer
                variant="permanent"
                sx={{
                    width: drawerWidth,
                    flexShrink: 0,
                    '& .MuiDrawer-paper': {
                        width: drawerWidth,
                        boxSizing: 'border-box',
                        borderRight: '1px solid',
                        borderColor: 'divider',
                    },
                }}
            >
                <Box sx={{ p: 3, display: 'flex', alignItems: 'center', gap: 1.5 }}>
                    <Box sx={{
                        bgcolor: 'primary.main',
                        color: 'white',
                        borderRadius: 1,
                        width: 40,
                        height: 40,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center'
                    }}>
                        <Inventory2 />
                    </Box>
                    <Box>
                        <Typography variant="subtitle1" fontWeight={700} lineHeight={1}>
                            IT Inventory
                        </Typography>
                        <Typography variant="caption" color="text.secondary" fontWeight={600} sx={{ letterSpacing: 1, textTransform: 'uppercase' }}>
                            Vestis
                        </Typography>
                    </Box>
                </Box>

                <List sx={{ px: 2, mt: 2 }} component="nav">
                    {[
                        { text: 'Дашборд', icon: <DashboardIcon />, active: true },
                        { text: 'Оборудование', icon: <Devices /> },
                        { text: 'Сотрудники', icon: <BadgeIcon /> },
                        { text: 'Локации', icon: <Place /> },
                        { text: 'Настройки', icon: <Settings /> },
                    ].map((item) => (
                        <ListItem key={item.text} disablePadding sx={{ mb: 0.5 }}>
                            <ListItemButton
                                selected={item.active}
                                sx={{
                                    borderRadius: 2,
                                    '&.Mui-selected': {
                                        bgcolor: 'primary.main',
                                        color: 'white',
                                        '&:hover': { bgcolor: 'primary.dark' },
                                        '& .MuiListItemIcon-root': { color: 'white' }
                                    }
                                }}
                            >
                                <ListItemIcon sx={{ minWidth: 40, color: item.active ? 'white' : 'text.secondary' }}>
                                    {item.icon}
                                </ListItemIcon>
                                <ListItemText primary={item.text} primaryTypographyProps={{ fontSize: '0.875rem', fontWeight: 500 }} />
                            </ListItemButton>
                        </ListItem>
                    ))}
                </List>

                <Box sx={{ mt: 'auto', p: 2, borderTop: '1px solid', borderColor: 'divider' }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, p: 1 }}>
                        <Avatar src="https://lh3.googleusercontent.com/aida-public/AB6AXuBtby-BeJ_BUeWvugAM0xZfpeK1-TFzOzF9jsZcVquzIXSQjk7vYTsVafF2kk9LPyXEN8okKEosjuYgyGqjZ_qS7pdLV-V3v4oQsv9IJMqbSu0R9UNlnVQdOcGbppTkD5OsD8BT2pDoxmTsylYEJiNu6gCmzh0v7NPbAZ9oL81r6vvmTa77TVE71Z95Q8SssaPZbarlb2T_gsiUg5JnlzZZFdJ6IavEymili5-LZRoY_oxBoMVvNCKr6h6T0aAPuup4hW3zzO4sIPk" />
                        <Box sx={{ overflow: 'hidden' }}>
                            <Typography variant="body2" fontWeight={500} noWrap>Alex Admin</Typography>
                            <Typography variant="caption" color="text.secondary" noWrap>System Admin</Typography>
                        </Box>
                    </Box>
                </Box>
            </Drawer>

            {/* Main Content */}
            <Box sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
                {/* Top Navbar */}
                <AppBar
                    position="sticky"
                    color="inherit"
                    elevation={0}
                    sx={{
                        borderBottom: '1px solid',
                        borderColor: 'divider',
                        backdropFilter: 'blur(8px)',
                        bgcolor: (theme) => alpha(theme.palette.background.default, 0.8)
                    }}
                >
                    <Toolbar sx={{ px: 4, py: 1 }}>
                        <Box sx={{ flexGrow: 1, display: 'flex', alignItems: 'center', gap: 4 }}>
                            <Typography variant="h6" fontWeight={700} color="text.primary">
                                Overview Dashboard
                            </Typography>
                            <Search>
                                <SearchIconWrapper>
                                    <SearchIcon />
                                </SearchIconWrapper>
                                <StyledInputBase placeholder="Search serials, assets, or employees..." />
                            </Search>
                        </Box>

                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                            <IconButton sx={{ bgcolor: 'grey.100', borderRadius: 2 }}>
                                <Badge variant="dot" color="error">
                                    <Notifications color="action" />
                                </Badge>
                            </IconButton>
                            <Button
                                variant="contained"
                                startIcon={<Add />}
                                disableElevation
                                sx={{ borderRadius: 2, fontWeight: 600, px: 3 }}
                            >
                                New Asset
                            </Button>
                        </Box>
                    </Toolbar>
                </AppBar>

                {/* Page Content */}
                <Box component="main" sx={{ flexGrow: 1, overflow: 'auto', p: 4 }}>
                    <Outlet />

                    <Box component="footer" sx={{ textAlign: 'center', py: 4 }}>
                        <Typography variant="caption" color="text.secondary">
                            IT Inventory Management System v2.4.1 • © 2024 Enterprise Assets Corp.
                        </Typography>
                    </Box>
                </Box>
            </Box>
        </Box>
    );
};
