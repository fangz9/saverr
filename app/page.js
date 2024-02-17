"use client"

import styles from './page.module.css'
import Image from 'next/image'
import Link from 'next/link'
import { useState, useEffect } from 'react'
import { FaArrowRight, FaRightToBracket, FaSquareXmark} from "react-icons/fa6";
// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';
// // Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import { Pagination, Navigation } from 'swiper/modules';
import Modal from '@mui/material/Modal';






export default function Home() {

  const [showModal, setShowModal] = useState(false)
  const [deviceWidth, setDeviceWidth] = useState(typeof window !== 'undefined' ? window.innerWidth : 0);
const [deviceHeight, setDeviceHeight] = useState(typeof window !== 'undefined' ? window.innerHeight : 0);



  useEffect(() => {
    // Function to update the device width in the state
    const updateDeviceWidth = () => {
      setDeviceWidth(window.innerWidth);
    };
    const updateDeviceHeight = () => {
      setDeviceHeight(window.innerHeight);
    };

    // Attach the event listener when the component mounts
    window.addEventListener('resize', updateDeviceWidth);
    window.addEventListener('resize', updateDeviceHeight);

    // Clean up the event listener when the component unmounts
    return () => {
      window.removeEventListener('resize', updateDeviceWidth);
      window.addEventListener('resize', updateDeviceHeight);
    };
  }, []);
  

  const showModalFunc = () => {
    setShowModal(true)
  }

  const closeModalFunc = () =>{
    setShowModal(false)
  }

  return (
    <main className={styles.main}>
      <div className={styles.description}> 
        <div>
          <a
            href="https://xeta.com.ng"
            target="_blank"
            rel="noopener noreferrer"
          >
            By{' Xeta Technologies'}
            <Image
              src="/xeta.png"
              alt="Xeta Logo"
              width={100}
              height={50}
              priority 
            />
          </a>
        </div>
        <div>
          <Link href="auth/login"><h2>Login</h2> <FaRightToBracket style={{marginLeft: "5px"}}/> </Link>
        </div>
      </div>
      
  
      <div className={styles.logoDiv}>
        <div className={styles.logoXText}>
        <Image src="/saverr_logo.png" width={220} height={220} alt="saverr_logo"/>
        <svg className={styles.logoDivSvg}>
          <text x="50%" y="50%" dy=".35em" textAnchor="middle" className={styles.logoDivText}>
            averr
          </text>
	     </svg>
       </div>
        <b className={styles.slang}>Cut Cost, Chase Dreams...</b>
      </div>

      <div className={styles.grid}>
        <Link
          href="auth/get-started"
          className={styles.card}
        >
          <h2>
            Get Started <span><FaArrowRight /></span>
          </h2>
          <p>Cut Cost and Chase your Dreams with Saverr</p>
        </Link>

        <a
          href="https://nextjs.org/learn?utm_source=create-next-app&utm_medium=appdir-template&utm_campaign=create-next-app"
          className={styles.card}
          target="_blank"
          rel="noopener noreferrer"
        >
          <h2>
            Join A Circle <span><FaArrowRight /></span>
          </h2>
          <p>Being Great you need a Team, Join a Saverr Circle and have fun</p>
        </a>

        <div  className={styles.card} onClick={showModalFunc}>
          <h2>
            About Saverr <span><FaArrowRight /></span>
          </h2>
          <p>Know Saverr's Mission and Aim.</p>
        </div>

        <a
          href="https://vercel.com/new?utm_source=create-next-app&utm_medium=appdir-template&utm_campaign=create-next-app"
          className={styles.card}
          target="_blank"
          rel="noopener noreferrer"
        >
          <h2>
            Meet Our Team <span><FaArrowRight /></span>
          </h2>
          <p>
            Meet The Amazing Saverr Team
          </p>
        </a>
      </div>
        <Modal
          open={showModal}
          onClose={closeModalFunc}
          aria-labelledby="modal-modal-title"
          aria-describedby="modal-modal-description"
          sx={{zIndex: '998'}}
        >
          
              <Swiper
              pagination={{
                type: 'progressbar',
              }}
              navigation={true}
              modules={[Pagination, Navigation]}
              className="mySwiper"
              style={{height: "100vh"}}
            >
              <SwiperSlide>
              <Image
              src="/1.png"
              alt="1" 
              width={deviceWidth}
              height={deviceHeight}
              priority
            />
              </SwiperSlide>
              <SwiperSlide>
              <Image
              src="/2.png"
              alt="2"
              width={deviceWidth}
              height={deviceHeight} 
              priority
            />
              </SwiperSlide>
              <SwiperSlide>
              <Image
              src="/3.png"
              alt="3"
              width={deviceWidth}
              height={deviceHeight} 
              priority
            />
              </SwiperSlide>
            </Swiper>
         </Modal>
         {showModal && <FaSquareXmark style={{position : 'absolute', right:'5%', top: '3%', cursor: "pointer", zIndex: '999'}} onClick={closeModalFunc} />}
    </main>
    
  )
}
