"use client"
import dynamic from 'next/dynamic'
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { Box, Button, Grid, Stack, TextField, Typography} from '@mui/material';
import { useAuth } from '../../hooks/use-auth';
import { FaCircleArrowLeft } from "react-icons/fa6";
import styles from './page.module.css'
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import { createTheme } from '../../dashboard/theme';
import { ThemeProvider } from '@mui/material/styles';



const Link = dynamic(() => import('next/link'), { ssr: false })

const Page = () => {
  
  const router = useRouter();
  const auth = useAuth();
  const formik = useFormik({
    initialValues: {
      email: '',
      name: '',
      password: '',
      saverrHandle: '',
      dob: null,
      submit: null,
    },
    validationSchema: Yup.object({
      email: Yup
        .string()
        .email('Must be a valid email')
        .max(255)
        .required('Email is required'),
      name: Yup
        .string()
        .max(255)
        .required('Name is required'),
      password: Yup
        .string()
        .max(255)
        .required('Password is required'),
      saverrHandle: Yup
        .string()
        .max(50)
        .required('Input a handle to share with others'),
      dob: Yup
        .date()
        .required('Please Input Your Date of Birth')  
    }),
    onSubmit: async (values, helpers) => {
      const formData = new FormData();
      formData.append('email', values.email);
      formData.append('name', values.name);
      formData.append('password', values.password);
      formData.append('saverrHandle', values.saverrHandle);
      formData.append('dob', values.dob);
      try {
        await auth.signUp(formData);
        router.push('/');
      } catch (err) {
        helpers.setStatus({ success: false });
        helpers.setErrors({ submit: err.message });
        helpers.setSubmitting(false);
      }
    }
  });
  const handleDateChange = (date) => {
    formik.setFieldValue('dob', date);
  };

  const text = () => {
    return(<small style={{color:'red'}}>{formik.touched.dob && formik.errors.dob}</small>)
  }

  

  const theme = createTheme();

  return (
    <div suppressHydrationWarning>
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
            py: '100px',
            width: '100%',
            backgroundColor: 'rgba(248, 248, 248, 0.849)',
            mt: 2,
            borderRadius: "30px",
          }}
        >
          <div>
            <Stack
              spacing={1}
              sx={{ mb: 3 }}
            >
              <Image src="/saverr_logo.png" width={100} height={100} style={{marginTop: "-50px"}} alt='Logo'/>
              <Typography variant="h4" sx={{color: "#1976d2", textAlign: 'center'}}>
                Register
              </Typography>
              <Typography
                color="black"
                variant="body2"
                sx={{textAlign: 'center'}}
              >
                Already have an account?
                &nbsp;
                <Link
                  href="/auth/login"
                  
                >
                  Login
                </Link>

              </Typography>
            </Stack>
            <form
              noValidate
              onSubmit={formik.handleSubmit}
            >
              <Stack
              spacing={1}
            >
              <Grid container spacing={2}>
              <Grid item xs={12} sm={6}>
                <TextField
                  error={!!(formik.touched.name && formik.errors.name)}
                  fullWidth
                  helperText={formik.touched.name && formik.errors.name}
                  label="Name"
                  name="name"
                  onBlur={formik.handleBlur}
                  onChange={formik.handleChange}
                  value={formik.values.name}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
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
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  error={!!(formik.touched.saverrHandle && formik.errors.saverrHandle)}
                  fullWidth
                  helperText={formik.touched.saverrHandle && formik.errors.saverrHandle}
                  label="Saverr Handle"
                  name="saverrHandle"
                  onBlur={formik.handleBlur}
                  onChange={formik.handleChange}
                  value={formik.values.saverrHandle}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
              <LocalizationProvider dateAdapter={AdapterDayjs}>
                <DatePicker
                fullWidth
                label="Date of Birth"
                onChange={handleDateChange}
                onError={(error, value) => {formik.setFieldError('dob', error);}}
                 value={formik.values.dob}
                  slotProps={{
                    textField: {
                      helperText: text(),
                    },
                  }}
                  disableFuture
                />
              </LocalizationProvider>

              </Grid>
              <Grid item xs={12}>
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
              </Grid>
              </Grid>
              </Stack>
              {formik.errors.submit && (
                <Typography
                  color="error"
                  sx={{ mt: 2 }}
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
          </div>
        </Box>
      </Box>
      </ThemeProvider>
    </div>
  );
};



export default Page;