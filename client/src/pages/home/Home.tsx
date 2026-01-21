import { Box, Card, Grid, Typography, Table, TableBody, TableCell, TableHead, TableRow, Chip, Button } from '@mui/material';
import {
    TrendingUp,
    TrendingDown,
    Inventory,
    VerifiedUser,
    Build,
    Dns,
    Videocam,
    BatteryChargingFull,
    AssignmentTurnedIn,
    MoveToInbox,
    Warning
} from '@mui/icons-material';
import { alpha, useTheme } from '@mui/material/styles';

const StatCard = ({ title, value, icon, color, trend }: any) => {

    return (
        <Card sx={{ p: 3, display: 'flex', flexDirection: 'column' }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <Box>
                    <Typography variant="body2" color="text.secondary" fontWeight={500}>
                        {title}
                    </Typography>
                    <Typography variant="h4" fontWeight={700} sx={{ mt: 1 }}>
                        {value}
                    </Typography>
                </Box>
                <Box sx={{
                    p: 1,
                    borderRadius: 2,
                    bgcolor: alpha(color, 0.1),
                    color: color,
                    display: 'flex'
                }}>
                    {icon}
                </Box>
            </Box>
            <Box sx={{ mt: 2, display: 'flex', alignItems: 'center', gap: 0.5 }}>
                {trend}
            </Box>
        </Card>
    );
};

export const Home = () => {
    const theme = useTheme();

    return (
        <Box sx={{ flexGrow: 1 }}>
            <Grid container spacing={3}>
                {/* Stats Row */}
                <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                    <StatCard
                        title="Total Assets"
                        value="1,240"
                        icon={<Inventory />}
                        color={theme.palette.primary.main}
                        trend={<Typography variant="caption" color="success.main" fontWeight={600} display="flex" alignItems="center" gap={0.5}><TrendingUp fontSize="small" /> +2.4% from last month</Typography>}
                    />
                </Grid>
                <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                    <StatCard
                        title="In Use"
                        value="980"
                        icon={<VerifiedUser />}
                        color="#16a34a" // green-600
                        trend={<Typography variant="caption" color="text.secondary" fontWeight={600}>79% Utilization rate</Typography>}
                    />
                </Grid>
                <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                    <StatCard
                        title="In Storage"
                        value="215"
                        icon={<Inventory />} // Replacing Package2
                        color="#d97706" // amber-600
                        trend={<Typography variant="caption" color="error.main" fontWeight={600} display="flex" alignItems="center" gap={0.5}><TrendingDown fontSize="small" /> -1.2% stock decrease</Typography>}
                    />
                </Grid>
                <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                    <StatCard
                        title="Under Repair"
                        value="45"
                        icon={<Build />}
                        color="#dc2626" // red-600
                        trend={<Typography variant="caption" color="warning.main" fontWeight={600} display="flex" alignItems="center" gap={0.5}><Warning fontSize="small" /> 5 critical tickets pending</Typography>}
                    />
                </Grid>

                {/* Main Content Grid */}
                <Grid size={{ xs: 12, lg: 4 }}>
                    <Card sx={{ p: 4, height: '100%' }}>
                        <Typography variant="h6" fontWeight={700} mb={3}>Asset Distribution</Typography>

                        <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                            {/* Donut Chart Simulation */}
                            <Box sx={{
                                width: 160,
                                height: 160,
                                borderRadius: '50%',
                                background: `conic-gradient(
                  ${theme.palette.primary.main} 0% 65%, 
                  #4c739a 65% 85%, 
                  #cfdbe7 85% 100%
                )`,
                                position: 'relative',
                                mb: 4,
                                '&::after': {
                                    content: '""',
                                    position: 'absolute',
                                    top: '50%',
                                    left: '50%',
                                    transform: 'translate(-50%, -50%)',
                                    width: 100,
                                    height: 100,
                                    borderRadius: '50%',
                                    bgcolor: 'background.paper'
                                }
                            }} />

                            {/* Legend */}
                            <Box sx={{ width: '100%', display: 'flex', flexDirection: 'column', gap: 2 }}>
                                <Box display="flex" justifyContent="space-between" alignItems="center">
                                    <Box display="flex" alignItems="center" gap={1}>
                                        <Box sx={{ width: 12, height: 12, borderRadius: '50%', bgcolor: 'primary.main' }} />
                                        <Typography variant="body2" fontWeight={500}>Laptops</Typography>
                                    </Box>
                                    <Typography variant="body2" fontWeight={700}>806 (65%)</Typography>
                                </Box>
                                <Box display="flex" justifyContent="space-between" alignItems="center">
                                    <Box display="flex" alignItems="center" gap={1}>
                                        <Box sx={{ width: 12, height: 12, borderRadius: '50%', bgcolor: '#4c739a' }} />
                                        <Typography variant="body2" fontWeight={500}>Monitors</Typography>
                                    </Box>
                                    <Typography variant="body2" fontWeight={700}>248 (20%)</Typography>
                                </Box>
                                <Box display="flex" justifyContent="space-between" alignItems="center">
                                    <Box display="flex" alignItems="center" gap={1}>
                                        <Box sx={{ width: 12, height: 12, borderRadius: '50%', bgcolor: '#cfdbe7' }} />
                                        <Typography variant="body2" fontWeight={500}>Peripherals</Typography>
                                    </Box>
                                    <Typography variant="body2" fontWeight={700}>186 (15%)</Typography>
                                </Box>
                            </Box>
                        </Box>
                    </Card>
                </Grid>

                <Grid size={{ xs: 12, lg: 8 }}>
                    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>

                        {/* Recent Activity */}
                        <Card>
                            <Box sx={{ px: 3, py: 2, borderBottom: 1, borderColor: 'divider', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <Typography variant="h6" fontWeight={700}>Recent Activity</Typography>
                                <Button size="small" sx={{ fontWeight: 600 }}>View All</Button>
                            </Box>

                            <Box>
                                {[
                                    { icon: <AssignmentTurnedIn fontSize="small" />, color: theme.palette.primary.main, text: "MacBook Pro M2 assigned to Ivan Ivanov", subtext: "10 minutes ago • Asset #LPT-2024-88" },
                                    { icon: <MoveToInbox fontSize="small" />, color: "#d97706", text: "Dell UltraSharp 27\" moved to Main Storage", subtext: "2 hours ago • By Administrator" },
                                    { icon: <Build fontSize="small" />, color: "#16a34a", text: "Repair completed for iPad Pro Gen 5", subtext: "Yesterday • Ready for pickup" },
                                    { icon: <Warning fontSize="small" />, color: "#dc2626", text: "Maintenance required for Server Rack A-12", subtext: "Yesterday • High Priority Alert" },
                                ].map((item, index) => (
                                    <Box key={index} sx={{ p: 2, display: 'flex', gap: 2, '&:hover': { bgcolor: 'action.hover' }, transition: 'background-color 0.2s' }}>
                                        <Box sx={{
                                            p: 1,
                                            borderRadius: '50%',
                                            bgcolor: alpha(item.color as string, 0.1),
                                            color: item.color,
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            height: 32,
                                            width: 32
                                        }}>
                                            {item.icon}
                                        </Box>
                                        <Box>
                                            <Typography variant="body2">
                                                {/* Simple parsing for bolding - handling visually */}
                                                {item.text}
                                            </Typography>
                                            <Typography variant="caption" color="text.secondary">
                                                {item.subtext}
                                            </Typography>
                                        </Box>
                                    </Box>
                                ))}
                            </Box>
                        </Card>

                        {/* Upcoming Maintenance */}
                        <Card>
                            <Box sx={{ px: 3, py: 2, borderBottom: 1, borderColor: 'divider' }}>
                                <Typography variant="h6" fontWeight={700}>Upcoming Maintenance</Typography>
                            </Box>
                            <Table>
                                <TableHead sx={{ bgcolor: 'background.default' }}>
                                    <TableRow>
                                        <TableCell><Typography variant="caption" fontWeight={600} color="text.secondary">ASSET NAME</Typography></TableCell>
                                        <TableCell><Typography variant="caption" fontWeight={600} color="text.secondary">CATEGORY</Typography></TableCell>
                                        <TableCell><Typography variant="caption" fontWeight={600} color="text.secondary">SCHEDULE</Typography></TableCell>
                                        <TableCell align="right"><Typography variant="caption" fontWeight={600} color="text.secondary">ACTION</Typography></TableCell>
                                    </TableRow>
                                </TableHead>
                                <TableBody>
                                    {[
                                        { name: "Server Rack A-12", icon: <Dns fontSize="small" />, category: "Infrastructure", time: "In 2 days", timeColor: "error" },
                                        { name: "Conf. Room A Projector", icon: <Videocam fontSize="small" />, category: "Peripherals", time: "In 5 days", timeColor: "warning" },
                                        { name: "UPS Battery Unit", icon: <BatteryChargingFull fontSize="small" />, category: "Infrastructure", time: "Next Week", timeColor: "default" },
                                    ].map((row, index) => (
                                        <TableRow key={index} hover>
                                            <TableCell>
                                                <Box display="flex" alignItems="center" gap={2}>
                                                    <Box sx={{ p: 0.5, bgcolor: 'background.default', borderRadius: 1, display: 'flex' }}>
                                                        {row.icon}
                                                    </Box>
                                                    <Typography variant="body2" fontWeight={500}>{row.name}</Typography>
                                                </Box>
                                            </TableCell>
                                            <TableCell><Typography variant="body2">{row.category}</Typography></TableCell>
                                            <TableCell>
                                                <Chip
                                                    label={row.time}
                                                    size="small"
                                                    color={row.timeColor as any}
                                                    sx={{
                                                        borderRadius: 1,
                                                        fontWeight: 700,
                                                        bgcolor: row.timeColor === 'default' ? 'action.selected' : undefined,
                                                        color: row.timeColor === 'default' ? 'text.secondary' : undefined
                                                    }}
                                                />
                                            </TableCell>
                                            <TableCell align="right">
                                                <Button size="small" sx={{ fontWeight: 700 }}>Schedule</Button>
                                            </TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        </Card>

                    </Box>
                </Grid>
            </Grid>
        </Box>
    );
};
