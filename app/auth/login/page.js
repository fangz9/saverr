"use client"

import { useCallback, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { createTheme } from '../../dashboard/theme';
import { ThemeProvider } from '@mui/material/styles';
import { FaRegFaceSmileBeam } from "react-icons/fa6";
import { useFormik } from 'formik';
import * as Yup from 'yup';
import styles from './page.module.css';
import { FaCircleArrowLeft } from "react-icons/fa6";
import {
  Alert,
  Box,
  Button,
  FormHelperText,
  Stack,
  Tab,
  Tabs,
  TextField,
  Typography
} from '@mui/material';
import { useAuth } from '../../hooks/use-auth';
// import { Layout as AuthLayout } from 'src/layouts/auth/layout';

const Page = () => {
  const router = useRouter();
  const auth = useAuth();
  const [method, setMethod] = useState('email');
  const formik = useFormik({
    initialValues: {
      email: 'demo@saverr.io',
      password: 'Password123!',
      submit: null
    },
    validationSchema: Yup.object({
      email: Yup
        .string()
        .email('Must be a valid email')
        .max(255)
        .required('Email is required'),
      password: Yup
        .string()
        .max(255)
        .required('Password is required')
    }),
    onSubmit: async (values, helpers) => {
      try {
        await auth.signIn(values.email, values.password);
        router.push('/');
      } catch (err) {
        helpers.setStatus({ success: false });
        helpers.setErrors({ submit: err.message });
        helpers.setSubmitting(false);
      }
    }
  });

  const handleMethodChange = useCallback(
    (event, value) => {
      setMethod(value);
    },
    []
  );
  const theme = createTheme();

 

  return (
    <div>
      <ThemeProvider theme={theme}>
      <Link href="/" className={styles.backLink}>    
      <FaCircleArrowLeft className={styles.backLinkIcon}/>
      </Link>
      <Box
        display="flex"
        justifyContent="center"
        height="100vh"
      >
        <Box
          boxShadow= "0px 8px 16px rgba(255, 255, 255, 0.4)"
          sx={{
            maxWidth: 550,
            px: 3,
            py: '70px',
            width: '100%',
            backgroundColor: 'rgba(248, 248, 248, 0.849)',
            mt: 1,
            borderRadius: "30px",
          }}
        >
          <div>
            <Stack
              spacing={1}
              sx={{ mb: 3 }}
            >
              
              <Image src="/saverr_logo.png" width={100} height={100} style={{marginTop: "-50px"}} alt="saverr_logo"/>
             
              <Typography variant="h4" sx={{color: '#1976d2', textAlign: 'center', marginTop: '-30px'}}>
                Welcome Back <FaRegFaceSmileBeam />
              </Typography>
              <Typography
                color="black"
                variant="body2"
                sx={{textAlign: 'center'}}
              >
                Don&apos;t have an account?
                &nbsp;
                <Link
                  href="/auth/get-started"               
                >
                  Register
                </Link>
              </Typography>
            </Stack>
            <Tabs
              onChange={handleMethodChange}
              sx={{ mb: 3 }}
              value={method}
            >
              <Tab
                label="Email"
                value="email"
              />
              <Tab
                label="Phone Number"
                value="phoneNumber"
              />
            </Tabs>
            {method === 'email' && (
              <form
                noValidate
                onSubmit={formik.handleSubmit}
              >
                <Stack spacing={3}>
                  <TextField
                    error={!!(formik.touched.email && formik.errors.email)}
                    fullWidth
                    helperText={formik.touched.email && formik.errors.email}
                    label="Email Address"
                    name="email"
                    onBlur={formik.handleBlur}
                    onChange={formik.handleChange}
                    type="email"
                    value={formik.values.email}
                  />
                  <TextField
                    error={!!(formik.touched.password && formik.errors.password)}
                    fullWidth
                    helperText={formik.touched.password && formik.errors.password}
                    label="Password"
                    name="password"
                    onBlur={formik.handleBlur}
                    onChange={formik.handleChange}
                    type="password"
                    value={formik.values.password}
                  />
                </Stack>
                {formik.errors.submit && (
                  <Typography
                    color="error"
                    sx={{ mt: 3 }}
                    variant="body2"
                  >
                    {formik.errors.submit}
                  </Typography>
                )}
                <Button
                  fullWidth
                  size="large"
                  sx={{ mt: 3 }}
                  type="submit"
                  variant="contained"
                >
                  Continue
                </Button>
              </form>
            )}
            {method === 'phoneNumber' && (
              <div>
                <Typography
                  sx={{ mb: 1 }}
                  variant="h6"
                >
                  Not available in the demo
                </Typography>
                <Typography color="text.secondary">
                  To prevent unnecessary costs we disabled this feature in the demo.
                </Typography>
              </div>
            )}
          </div>
        </Box>
      </Box>
      </ThemeProvider>
    </div>
  );
};


export default Page;