import React, { useEffect, useState } from 'react'
import { useDispatch } from 'react-redux';

const TopTabs = ({step,setStep}) => {
    const [scrolled, setScrolled] = useState(false);
    const dispatch = useDispatch();
    useEffect(() => {
      const handleScroll = () => {
        if (window.scrollY > 72) {
          setScrolled(true);
        } else {
          setScrolled(false);
        }
      };
  
      window.addEventListener('scroll', handleScroll);
      
      // Cleanup the event listener on component unmount
      return () => {
        window.removeEventListener('scroll', handleScroll);
      };
    }, [scrolled]);
  return (
    <>
    <div className={!scrolled? 'top-tabs': 'top-tabs fixed-tab'}>
                  <div className='p-1 d-flex justify-content-start align-items-center gap-3'>
                            <div className={step === 1 ? 'text-primary stepItem active mb-2' : 'text-primary stepItem mb-2'} onClick={()=> setStep(1)}>
                              <span>General Information</span>
                              <div class="progressStep"></div>
                            </div>
                            <div className={step === 2 ? 'text-primary stepItem active mb-2' : 'text-primary stepItem mb-2'} onClick={()=> setStep(2)}>
                              <span>Tracking & Payout</span>
                              <div class="progressStep"></div>
                            </div>
                            <div className={step === 3 ? 'text-primary stepItem active mb-2' : 'text-primary stepItem mb-2'} onClick={()=> setStep(3)}>
                              <span>Creatives</span>
                              <div class="progressStep"></div>
                            </div>
                            <div className={step === 4 ? 'text-primary stepItem active mb-2' : 'text-primary stepItem mb-2'} onClick={()=> setStep(4)}>
                              <span>Landing Page</span>
                              <div class="progressStep"></div>
                            </div>
                        </div> 
                  </div>
    </>
  )
}

export default TopTabs