import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import {TransferrableBalance} from "../sections/wallet/transferrable-balance"

const Page = () => {
  return (
    <Box sx={{ flexGrow: 1 }}>
        <Container maxWidth="xl">
            <TransferrableBalance value="100k" sx={{ height: '100%', py: 3 }} canTransfer= {true}/>
        </Container>
    </Box>
  )
}

export default Page
