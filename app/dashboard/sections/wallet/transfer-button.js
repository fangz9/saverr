import Button from '@mui/material/Button';

export const TransferButton = (props) => {
    const {canTransfer} = props 
  return (
    <div>
       {canTransfer ? 
       (<Button variant="contained" >Transfer</Button>) : (<Button variant="contained" disabled>Transfer</Button>)}
    </div>
  )
}


