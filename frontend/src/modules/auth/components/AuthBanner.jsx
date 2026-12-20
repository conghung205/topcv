import companyImageAuth from "@assets/images/auth-company-image.png";

export default function AuthBanner() {
    return (
        <div className="relative h-full w-full overflow-hidden text-white">
            <img
                src={companyImageAuth}
                alt=""
                className="absolute inset-0 h-full w-full object-cover"
            />

            {/* Overlay */}
            <div className="absolute inset-0 bg-black/50" />

            {/* Content */}
            <div className="relative z-10 p-12">
                <h1 className="text-4xl font-bold leading-tight">
                    Tuyển dụng hiệu quả,
                    <br />
                    <span className="text-primary">Kết nối đúng nhân tài.</span>
                </h1>

                <p className="mt-4 text-sm leading-relaxed text-white/90">
                    Đơn giản hóa quy trình tuyển dụng, dễ dàng đăng tin việc
                    làm, quản lý hồ sơ ứng viên và tìm kiếm nhân tài phù hợp để
                    xây dựng đội ngũ vững mạnh cho doanh nghiệp của bạn.
                </p>
            </div>
        </div>
    );
}
