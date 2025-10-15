import HomeIcon from '@mui/icons-material/Home'
import TableIcon from '@mui/icons-material/Tablebar'
import Drawer from '@mui/material/Drawer'
import List from '@mui/material/List'
import ListItem from '@mui/material/ListItem'
import ListItemButton from '@mui/material/ListItemButton'
import ListItemIcon from '@mui/material/ListItemIcon'
import { Link, useMatchRoute } from '@tanstack/react-router'

const drawerWidth = 80

const navItems = [
  { to: '/', icon: <HomeIcon />, label: 'Home' },
  {to: '/tables', icon: < TableIcon/>, label: 'Tables'}
]

export default function Sidebar() {
  const matchRoute = useMatchRoute()

  return (
    <Drawer
      sx={{
        width: drawerWidth,
        flexShrink: 0,
        '& .MuiDrawer-paper': {
          width: drawerWidth,
          boxSizing: 'border-box',
        },
      }}
      variant="permanent"
      anchor="left"
    >
      <List sx={{ mt: '64px' }}> {/* Add margin-top to clear the header */}
        {navItems.map((item) => (
          <ListItem key={item.to} disablePadding>
            <ListItemButton
              // Use the `component` prop to integrate with TanStack Router's Link
              component={Link}
              to={item.to}
              selected={!!matchRoute({ to: item.to, fuzzy: true })}
              title={item.label}
            >
              <ListItemIcon>{item.icon}</ListItemIcon>
            </ListItemButton>
          </ListItem>
        ))}
      </List>
    </Drawer>
  )
}