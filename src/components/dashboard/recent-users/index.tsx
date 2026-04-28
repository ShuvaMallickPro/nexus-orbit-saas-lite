import CardHeader from "@mui/material/CardHeader";
import CardContent from "@mui/material/CardContent";
import Typography from "@mui/material/Typography";
import Avatar from "@mui/material/Avatar";
import Chip from "@mui/material/Chip";
import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import { getUsers } from "@/actions/user-actions";
import { DashboardCard, UserRow } from "./styles";

export default async function RecentUsersTable() {
  const users = await getUsers();

  const recentUsers = users
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, 5);

  return (
    <DashboardCard>
      <CardHeader title="Recent Users" sx={{ pb: 0 }} />

      <CardContent sx={{ "&:last-child": { pb: 1 } }}>
        <Stack spacing={0}>
          {recentUsers.map((user, index) => (
            <UserRow key={user.id} isOdd={index % 2 === 0}>
              <Box display="flex" alignItems="center" gap={1.5}>
                <Avatar
                  src={user.image || undefined}
                  alt={user.name || "U"}
                  sx={{ width: 36, height: 36, borderRadius: "full" }}
                >
                  {user.name?.[0]}
                </Avatar>

                <Box lineHeight={1.2}>
                  <Typography variant="body2" fontWeight={600}>
                    {user.name}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    {user.email}
                  </Typography>
                </Box>
              </Box>

              <Stack direction="row" spacing={1} alignItems="center">
                {user.isAdmin && <Chip label="Admin" size="small" variant="filled" />}
                <Chip
                  label={user.hasAccess ? "Active" : "Inactive"}
                  size="small"
                  color={user.hasAccess ? "primary" : "default"}
                  variant={user.hasAccess ? "filled" : "filled"}
                />
              </Stack>
            </UserRow>
          ))}
        </Stack>
      </CardContent>
    </DashboardCard>
  );
}
