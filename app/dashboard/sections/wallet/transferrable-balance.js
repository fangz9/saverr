import PropTypes from 'prop-types';
import { TbCurrencyNaira } from "react-icons/tb";
import { Avatar, Card, CardContent, Stack, Grid,  SvgIcon, Typography } from '@mui/material';
import {TransferButton} from './transfer-button';

export const TransferrableBalance = (props) => {
 const { value, sx, canTransfer } = props;
  return (
    <Stack spacing={2}>
    <Card sx={sx}>
      <CardContent>
        <Stack
          alignItems="flex-start"
          direction="row"
          justifyContent="space-between"
          spacing={3}
        >
          <Stack spacing={1}>
            <Typography
              color="text.secondary"
              variant="overline"
            >
              Transferrable Balance
            </Typography>
            <Typography variant="h4">
              {value}
            </Typography>
          </Stack>
          <Avatar
            sx={{
              backgroundColor: 'primary.main',
              height: 56,
              width: 56
            }}
          >
            <SvgIcon>
              <TbCurrencyNaira />
            </SvgIcon>
          </Avatar>
        </Stack>
      </CardContent>
    </Card>
    <TransferButton canTransfer={canTransfer}/>
    </Stack>
  )
}




TransferrableBalance.propTypes = {
  value: PropTypes.string,
  sx: PropTypes.object,
  canTransfer: PropTypes.bool,
};
