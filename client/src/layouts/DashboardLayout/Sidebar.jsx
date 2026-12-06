import {
  Box,
  Divider,
  IconButton,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Tooltip,
  Typography,
} from "@mui/material";
import {
  DashboardOutlined,
  CloudUploadOutlined,
  HistoryOutlined,
  ChevronLeft,
  ChevronRight,
  AutoAwesomeOutlined,
} from "@mui/icons-material";
import { NavLink, useLocation } from "react-router-dom";

const NAV_ITEMS = [
  { label: "Dashboard", path: "/dashboard", icon: <DashboardOutlined /> },
  { label: "Upload Document", path: "/dashboard/upload", icon: <CloudUploadOutlined /> },
  { label: "Past Searches", path: "/dashboard/history", icon: <HistoryOutlined /> },
];

function Sidebar({ collapsed, onToggle, onNavigate }) {
  const location = useLocation();

  return (
    <Box
      sx={{
        height: "100%",
        display: "flex",
        flexDirection: "column",
        bgcolor: "#19283E",
        color: "#FFFFFF",
      }}
    >
      <Box
        sx={{
          minHeight: 72,
          px: collapsed ? 1.5 : 2.5,
          display: "flex",
          alignItems: "center",
          justifyContent: collapsed ? "center" : "space-between",
          gap: 1,
        }}
      >
        <Box sx={{ display: "flex", alignItems: "center", gap: 1.25, minWidth: 0 }}>
          <Box
            sx={{
              width: 36,
              height: 36,
              flexShrink: 0,
              display: "grid",
              placeItems: "center",
              borderRadius: 2,
              bgcolor: "#2F80ED",
            }}
          >
            <AutoAwesomeOutlined sx={{ fontSize: 21 }} />
          </Box>
          {!collapsed && (
            <Typography fontWeight={700} fontSize={17} noWrap>
              Knowledge Base
            </Typography>
          )}
        </Box>

        {!collapsed && (
          <Tooltip title="Collapse sidebar">
            <IconButton
              onClick={onToggle}
              size="small"
              aria-label="Collapse sidebar"
              sx={{ color: "#B8C5D6", "&:hover": { bgcolor: "#263A56" } }}
            >
              <ChevronLeft />
            </IconButton>
          </Tooltip>
        )}
        {collapsed && (
          <Tooltip title="Expand sidebar">
            <IconButton
              onClick={onToggle}
              size="small"
              aria-label="Expand sidebar"
              sx={{
                position: "absolute",
                top: 80,
                left: 52,
                zIndex: 1,
                color: "#FFFFFF",
                bgcolor: "#263A56",
                "&:hover": { bgcolor: "#344D70" },
              }}
            >
              <ChevronRight fontSize="small" />
            </IconButton>
          </Tooltip>
        )}
      </Box>

      <Divider sx={{ borderColor: "#2B3C53" }} />

      {!collapsed && (
        <Typography
          variant="overline"
          sx={{ px: 3, pt: 3, pb: 1, color: "#8293AA", letterSpacing: 1.2 }}
        >
          Workspace
        </Typography>
      )}

      <List sx={{ px: 1.25, pt: collapsed ? 2.5 : 0.5 }}>
        {NAV_ITEMS.map((item) => {
          const selected =
            item.path === "/dashboard"
              ? location.pathname === item.path
              : location.pathname.startsWith(item.path);

          const link = (
            <ListItemButton
              component={NavLink}
              to={item.path}
              onClick={onNavigate}
              selected={selected}
              sx={{
                minHeight: 48,
                mb: 0.75,
                px: collapsed ? 1.5 : 2,
                justifyContent: collapsed ? "center" : "initial",
                borderRadius: 2,
                color: selected ? "#FFFFFF" : "#B8C5D6",
                "&.Mui-selected": {
                  bgcolor: "#2C4260",
                  color: "#FFFFFF",
                },
                "&.Mui-selected:hover": { bgcolor: "#344D70" },
                "&:hover": { bgcolor: "#263A56", color: "#FFFFFF" },
              }}
            >
              <ListItemIcon
                sx={{
                  minWidth: 0,
                  mr: collapsed ? 0 : 2,
                  justifyContent: "center",
                  color: "inherit",
                }}
              >
                {item.icon}
              </ListItemIcon>
              {!collapsed && (
                <ListItemText
                  primary={item.label}
                  primaryTypographyProps={{ fontSize: 14, fontWeight: selected ? 600 : 500 }}
                />
              )}
            </ListItemButton>
          );

          return collapsed ? (
            <Tooltip key={item.path} title={item.label} placement="right">
              {link}
            </Tooltip>
          ) : (
            <Box key={item.path}>{link}</Box>
          );
        })}
      </List>

      <Box sx={{ flexGrow: 1 }} />
      <Divider sx={{ borderColor: "#2B3C53" }} />
      <Box sx={{ px: collapsed ? 1 : 2.5, py: 2.25 }}>
        {!collapsed ? (
          <>
            <Typography variant="caption" sx={{ color: "#8293AA", display: "block" }}>
              Your company knowledge,
            </Typography>
            <Typography variant="caption" sx={{ color: "#8293AA" }}>
              all in one place.
            </Typography>
          </>
        ) : (
          <Tooltip title="Your company knowledge, all in one place" placement="right">
            <Box sx={{ textAlign: "center", color: "#8293AA", fontSize: 18 }}>✦</Box>
          </Tooltip>
        )}
      </Box>
    </Box>
  );
}

export default Sidebar;
