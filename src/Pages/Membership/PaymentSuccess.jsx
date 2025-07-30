import { useEffect, useContext } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { AuthContext } from '../../Shared/JoinWebsite/Provider/AuthProvider';

const PaymentSuccess = () => {
  const [searchParams] = useSearchParams();
  const sessionId = searchParams.get('session_id');
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  useEffect(() => {
    const verifyPayment = async () => {
      try {
        const res = await fetch('https://climate-3swo.onrender.com/verify-session', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json',Authorization : `Bearer ${user.accessToken}` },
          body: JSON.stringify({ sessionId }),
        });
        const data = await res.json();

        if (data.success) {
          // ✅ Force refresh Firebase ID token
          if (user?.getIdToken) {
            await user.getIdToken(true); // true forces refresh
          }

          
        }
      } catch (error) {
        console.error("Payment verification failed:", error);
      }
    };

    if (sessionId) verifyPayment();
  }, [sessionId, user, navigate]);

  return (
    <div className="min-h-screen flex items-center justify-center">
      <h2 className="text-xl font-bold text-green-600">🎉 Payment Successful!</h2>
    </div>
  );
};

export default PaymentSuccess;
