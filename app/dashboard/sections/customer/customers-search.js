import MagnifyingGlassIcon from '@heroicons/react/24/solid/MagnifyingGlassIcon';
import { Card, InputAdornment, OutlinedInput, SvgIcon } from '@mui/material';

export const CustomersSearch = () => (
  <Card sx={{ p: 2, bgcolor: "inherit", color: "white" }}>
    <OutlinedInput
      fullWidth
      placeholder="Search saverr's"
      startAdornment={(
        <InputAdornment position="start">
          <SvgIcon
            color="action"
            fontSize="small"
          >
            <MagnifyingGlassIcon color='white'/>
          </SvgIcon>
        </InputAdornment>
      )}
      sx={{ maxWidth: 500, '& input::placeholder': { color: 'white' } }}
    />
  </Card>
);
