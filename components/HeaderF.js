import React, { useEffect, useState } from 'react';
import style from '../styles/Home.module.css';
import { useRouter } from 'next/router';
import Link from 'next/link';
import Image from 'next/image';

const FREE_TRAINING_URL = "https://forms.gle/Yts4N5nocq36NyKy5";

const HeaderF = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const router = useRouter();
  const isHome = router.pathname === "/";
  const isAbout = router.pathname === "/about";

  const [open, setOpen] = useState(false);

  const handleRegister = () => {
    setOpen(false);
    router.push("/auth/register");
  };

  const handleFreeTraining = () => {
    setOpen(false);
    window.open(FREE_TRAINING_URL, "_blank");
  };
  //  const handleChange = (e) => {
  //   const value = e.target.value;
  //   if (value === "register") {
  //     router.push("/auth/register");
  //   } else if (value === "freeTraining") {
  //     window.open("https://forms.gle/Yts4N5nocq36NyKy5", "_blank");
  //   }
  // }

  useEffect(() => {
    window.onscroll = function () {
      setScrolled(window.scrollY > 30);
    };
  }, []);

  return (
    <section
      className={`${style.headerContainer} ${scrolled ? style.headerBackground : ''}`}
    >
      <div className={style.brandContainer}>
        <div className={style.logoContainer}>
          <Image src="/img/samictechlogo.png" alt="Samic Tech Hub" layout="fill"/>
        </div>
        <h1>Samic Tech Hub</h1>
      </div>

      <button
        className={style.hamburger}
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle menu"
      >
        <div className={`${style.bar} ${menuOpen ? style.bar1Open : ''}`} />
        <div className={`${style.bar} ${menuOpen ? style.bar2Open : ''}`} />
        <div className={`${style.bar} ${menuOpen ? style.bar3Open : ''}`} />
      </button>

      <div
        className={`${style.headerNav} ${
          menuOpen ? style.navOpen : ''
        }`}
      >
        <div className={style.navLinks}>
          <div className={style.navLink}>
            <Link href="/">Home</Link>
          </div>
          <div className={style.navLink}>
            <Link href="/about">About</Link>
          </div>
          <div className={style.navLink}>
            <Link href="https://blog.samictechhub.com/">Blog</Link>
          </div>
          <div className={style.navLink}>
            <Link href="/tracks/course">Training</Link>
          </div>
           <div className={style.navLink}>
            <Link href="/coworkingSpace">Co-Workspace</Link>
          </div>
          <div className={style.navLink}>
            <Link href="/">Contact us</Link>
          </div>
          <div className={style.navLink}>
            <Link href="/auth/mentorRegister">Apply as a Mentor</Link>
          </div>
          {/* The Register button is hidden on mobile, so offer it in the menu */}
          <div className={`${style.navLink} ${style.mobileNavLink}`}>
            <Link href="/auth/register">Register for Our Courses</Link>
          </div>
          {/* Free training is not running at the moment. Uncomment to bring it back.
          <div className={`${style.navLink} ${style.mobileNavLink}`}>
            <a
              href={FREE_TRAINING_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMenuOpen(false)}
            >
              Register for the Free Training
            </a>
          </div>
          */}
        </div>
     
      </div>

       <div className={style.navButton}>
      {isHome && (
        <div className={style.dropdownWrapper}>
          <button
            className={style.primaryBtn}
            onClick={() => setOpen(!open)}
          >
            Register
            <span className={style.arrow}>▾</span>
          </button>

          {open && (
            <div className={style.dropdownMenu}>
              <div className={style.dropdownItem} onClick={handleRegister}>
                Register for Our Courses
              </div>
              {/* Free training is not running at the moment. Uncomment to bring it back.
              <div className={style.dropdownItem} onClick={handleFreeTraining}>
                Register for the Free Training
              </div>
              */}
            </div>
          )}
        </div>
      )}
    </div>
    {/* <div className={style.navButton}>
       {isHome && (
            <button
              onClick={() => router.push('/auth/register')}
              className="primaryBtn"
            >
              Register
            </button>
          )}
    </div> */}
      

          <div className={style.navButton}>
          {isAbout && (
            <button
              onClick={() => router.push('/auth/register')}
              className="primaryBtn"
            >
              Register
            </button>
          )}
        </div>
       
    
    </section>
  );
};

export default HeaderF;
