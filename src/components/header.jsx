import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
const Header = () =>{
    return(
        <>
        <Box sx={{ flexGrow: 1 }}>
  <AppBar
    position="static"
    sx={{
      px: 2, 
    }}
  >
    <Toolbar disableGutters>
      <Typography variant="h6" component="div" sx={{ textAlign: "left" }}>
        Book Management
      </Typography>
    </Toolbar>
  </AppBar>
</Box>

        </>
    )
}
export default Header;