import { useEffect, useState } from "react";
import axios from "axios";

export default function UserProfile() {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchUserProfile = async () => {
            const token = localStorage.getItem("token"); // ✅ جلب التوكن من التخزين المحلي
            
            if (!token) {
                setError("❌ لم يتم العثور على التوكن، يرجى تسجيل الدخول.");
                setLoading(false);
                return;
            }

            try {
                const response = await axios.get("http://127.0.0.1:8000/api/auth/user-profile", {
                    headers: {
                        "Authorization": `Bearer ${token}`, // ✅ إرسال التوكن مع الطلب
                        "Accept": "application/json",
                    },
                });

                if (response.status === 200) {
                    setUser(response.data);
                } else {
                    setError("❌ لم يتم تحميل بيانات المستخدم بنجاح.");
                }
            } catch (err) {
                if (err.response && err.response.status === 401) {
                    setError("❌ انتهت صلاحية الجلسة، يرجى تسجيل الدخول مجددًا.");
                    localStorage.removeItem("token"); // ✅ مسح التوكن عند انتهاء الصلاحية
                } else {
                    setError("❌ حدث خطأ أثناء جلب بيانات الملف الشخصي.");
                }
            } finally {
                setLoading(false);
            }
        };

        fetchUserProfile();
    }, []);

    if (loading) return <p>⏳ جارٍ تحميل البيانات...</p>;
    if (error) return <p style={{ color: "red" }}>{error}</p>;

    return (
        <div>
            <h2>👤 الملف الشخصي</h2>
            {user ? (
                <>
                    <p><strong>📛 الاسم:</strong> {user.name}</p>
                    <p><strong>📧 البريد الإلكتروني:</strong> {user.email}</p>
                    <p><strong>🆔 معرف المستخدم:</strong> {user.id}</p>
                </>
            ) : (
                <p>⚠️ لا توجد بيانات متاحة.</p>
            )}
        </div>
    );
}
