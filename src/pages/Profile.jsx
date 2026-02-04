import React from 'react';
import styles from './css/Profile.module.css';

const Profile = () => {
  const handleImageChange = () => {
    // Add image upload logic here
    console.log('Change profile picture');
  };

  return (
    <div className={styles.container}>
      <div className={styles.wrapper}>
        

        <div className={styles.card}>
            <h1 className={styles.pageTitle}>
          Account Settings
        </h1>
          <div className={styles.profileSection}>
            <div className={styles.avatarContainer}>
              <img 
                src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=120&h=120&fit=crop&crop=faces"
                alt="User Profile"
                className={styles.avatar}
              />
              <button 
                className={styles.cameraButton}
                onClick={handleImageChange}
                aria-label="Change profile picture"
              >
                <svg 
                  width="14" 
                  height="14" 
                  viewBox="0 0 24 24" 
                  fill="none" 
                  stroke="white" 
                  strokeWidth="2.5"
                  strokeLinecap="round" 
                  strokeLinejoin="round"
                >
                  <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/>
                  <circle cx="12" cy="13" r="4"/>
                </svg>
              </button>
            </div>

            <div className={styles.userInfo}>
              <h2 className={styles.userName}>
                Marry Doe
              </h2>
              <p className={styles.userEmail}>
                Marry@Gmail.Com
              </p>
            </div>
          </div>

          <p className={styles.description}>
            Lorem Ipsum Dolor Sit Amet. Consetetur Sadipscing Elitr, Sed Diam Nonumy Eirmod Tempor Invidunt Ut Labore Et Dolore Magna Aliquyam Erat, Sed Diam
          </p>
        </div>
      </div>
    </div>
  );
};

export default Profile;