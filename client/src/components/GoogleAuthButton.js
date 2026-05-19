import React from 'react';
import { GoogleLogin } from '@react-oauth/google';
import toast from 'react-hot-toast';

const GoogleAuthButton = ({ onSuccess, text = 'signin_with' }) => {
  if (!process.env.REACT_APP_GOOGLE_CLIENT_ID) {
    return null;
  }

  return (
    <div className="flex justify-center">
      <GoogleLogin
        onSuccess={(credentialResponse) => {
          if (!credentialResponse.credential) {
            toast.error('Google did not return a sign-in credential');
            return;
          }
          onSuccess(credentialResponse.credential);
        }}
        onError={() => toast.error('Google sign-in failed')}
        text={text}
        theme="filled_black"
        shape="rectangular"
        size="large"
        width="384"
      />
    </div>
  );
};

export default GoogleAuthButton;
