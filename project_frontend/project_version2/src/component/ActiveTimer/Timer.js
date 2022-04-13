/*
import React, { useState, useEffect } from 'react';
import './Timer.css'
import { useNavigate } from 'react-router';

const Timer = () => {
    const [seconds, setSeconds] = useState(0);
    const [minutes, setMinutes] = useState(0);
    const [isActive, setIsActive] = useState(false);
    const navigate = useNavigate()
    function toggle() {
        setIsActive(!isActive);
    }

    function reset() {
        setSeconds(0);
        setIsActive(false);
    }

    const logoutUser = () => {
        // remove the logged users details from session storage
        sessionStorage.removeItem('customer_id')
        sessionStorage.removeItem('first_name')
        sessionStorage.removeItem('last_name')
        sessionStorage.removeItem('loginStatus')
        sessionStorage.removeItem('mobile_no')
        sessionStorage.removeItem('email')
        sessionStorage.removeItem('dept_id')
        sessionStorage.removeItem('staff_id')
        localStorage.removeItem('token')
    
        if(sessionStorage.getItem('role'))
        {
        sessionStorage.removeItem('role')
        // navigate to sign in component
        navigate('/administratorsignin')
        //   window.location.reload()
        }
        else
        navigate('/signin')
        //   window.location.reload()
    }

    useEffect(() => {
        let interval = null;
        if (isActive) {
        interval = setInterval(() => {
            setSeconds(seconds => seconds + 1);
        }, 1000);
        } else if (!isActive && seconds !== 0) {
        clearInterval(interval);
        }
        if(seconds%60 == 0 && seconds != 0)
        {
            setMinutes(minutes + 1)
            setSeconds(0)
        }
        return () => clearInterval(interval);
    }, [isActive, seconds]);

    return (
        <div className="app">
        <div className="time">
            {minutes}m : {seconds}s
        </div>
        <div className="row">
            <button className={`button button-primary button-primary-${isActive ? 'active' : 'inactive'}`} onClick={toggle}>
            {isActive ? 'Pause' : 'Start'}
            </button>
            <button className="button" onClick={reset}>
            Reset
            </button>
            { minutes == 10 ?
            <>
                logoutoutuser()
            </>
            :
            <>
            </>
            }
        </div>
        </div>
    );
    };

export default Timer;
*/